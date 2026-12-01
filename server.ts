import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  ChallengeFeedback,
  ChallengeFeedbackRequest,
  ClassroomData,
  ClassroomRequest,
} from './src/types/classroom.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY is not configured on the server. Add your Gemini API key in Settings > Secrets to generate custom classrooms.'
    );
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractGeminiError(error: unknown): { status: number; message: string } {
  if (error instanceof Error) {
    const withCode = error as Error & { status?: number; statusCode?: number };
    let status = withCode.statusCode || withCode.status || 500;
    let msg = error.message || 'Unexpected error communicating with Gemini API.';

    if (msg.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(msg);
        if (parsed?.error?.message) {
          msg = parsed.error.message;
        }
        if (typeof parsed?.error?.code === 'number') {
          status = parsed.error.code;
        }
      } catch {
        // Keep original message if not JSON
      }
    }

    if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || status === 403) {
      return {
        status: 403,
        message: 'Gemini API key was rejected. Please verify your API key in Settings > Secrets.',
      };
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || status === 429) {
      return {
        status: 429,
        message: 'Rate limit reached. Please wait a moment and try again.',
      };
    }
    if (msg.includes('UNAVAILABLE') || status === 503) {
      return {
        status: 503,
        message:
          'The AI learning coach is experiencing temporary high demand. Please wait a few seconds and try again.',
      };
    }
    return { status: status >= 400 && status < 600 ? status : 500, message: msg };
  }
  return { status: 500, message: 'Unexpected server error.' };
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const { status } = extractGeminiError(err);
      const isTransient = status === 503 || status === 429;
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      const delayMs = 600 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

const classroomResponseSchema = {
  type: Type.OBJECT,
  properties: {
    welcome: {
      type: Type.OBJECT,
      properties: {
        greeting: { type: Type.STRING },
        savedNotesRecap: { type: Type.STRING },
        roadmap: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              estimatedMinutes: { type: Type.INTEGER },
            },
            required: ['stepNumber', 'title', 'summary', 'estimatedMinutes'],
          },
        },
      },
      required: ['greeting', 'savedNotesRecap', 'roadmap'],
    },
    coreLesson: {
      type: Type.OBJECT,
      properties: {
        stepTitle: { type: Type.STRING },
        styleLabel: { type: Type.STRING },
        openingHook: { type: Type.STRING },
        blocks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              heading: { type: Type.STRING },
              narrative: { type: Type.STRING },
              keyExample: { type: Type.STRING },
              quickCheckQuestion: { type: Type.STRING },
            },
            required: ['heading', 'narrative', 'keyExample', 'quickCheckQuestion'],
          },
        },
        takeawayBridge: { type: Type.STRING },
      },
      required: ['stepTitle', 'styleLabel', 'openingHook', 'blocks', 'takeawayBridge'],
    },
    visualLab: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        diagramKind: { type: Type.STRING },
        caption: { type: Type.STRING },
        nodes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              label: { type: Type.STRING },
              role: { type: Type.STRING },
              detail: { type: Type.STRING },
              metricOrValue: { type: Type.STRING },
            },
            required: ['id', 'label', 'role', 'detail', 'metricOrValue'],
          },
        },
        asciiDiagram: { type: Type.STRING },
        comparisonTable: {
          type: Type.OBJECT,
          properties: {
            headers: { type: Type.ARRAY, items: { type: Type.STRING } },
            rows: {
              type: Type.ARRAY,
              items: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
          },
          required: ['headers', 'rows'],
        },
        realWorldImageIdeas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              searchPhrase: { type: Type.STRING },
              whatToLookFor: { type: Type.STRING },
            },
            required: ['title', 'searchPhrase', 'whatToLookFor'],
          },
        },
      },
      required: [
        'title',
        'diagramKind',
        'caption',
        'nodes',
        'asciiDiagram',
        'comparisonTable',
        'realWorldImageIdeas',
      ],
    },
    mediaShelf: {
      type: Type.OBJECT,
      properties: {
        youtubeQueries: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              searchPhrase: { type: Type.STRING },
              whyItHelps: { type: Type.STRING },
              bestMomentToWatch: { type: Type.STRING },
            },
            required: ['id', 'searchPhrase', 'whyItHelps', 'bestMomentToWatch'],
          },
        },
        readingTopics: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              topicTitle: { type: Type.STRING },
              searchKeywords: { type: Type.STRING },
              whyItHelps: { type: Type.STRING },
            },
            required: ['id', 'topicTitle', 'searchKeywords', 'whyItHelps'],
          },
        },
      },
      required: ['youtubeQueries', 'readingTopics'],
    },
    challenge: {
      type: Type.OBJECT,
      properties: {
        challengeType: { type: Type.STRING },
        title: { type: Type.STRING },
        prompt: { type: Type.STRING },
        starterHint: { type: Type.STRING },
        sampleStrongAnswer: { type: Type.STRING },
      },
      required: ['challengeType', 'title', 'prompt', 'starterHint', 'sampleStrongAnswer'],
    },
    studyToolkit: {
      type: Type.OBJECT,
      properties: {
        pinnedTakeaways: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        highlightedSentences: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              sourceLabel: { type: Type.STRING },
            },
            required: ['text', 'sourceLabel'],
          },
        },
        notepadSummary: { type: Type.STRING },
        nextLessonIdeas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ['title', 'reason'],
          },
        },
      },
      required: [
        'pinnedTakeaways',
        'highlightedSentences',
        'notepadSummary',
        'nextLessonIdeas',
      ],
    },
  },
  required: [
    'welcome',
    'coreLesson',
    'visualLab',
    'mediaShelf',
    'challenge',
    'studyToolkit',
  ],
};

const feedbackResponseSchema = {
  type: Type.OBJECT,
  properties: {
    verdictLabel: { type: Type.STRING },
    celebration: { type: Type.STRING },
    strengthNote: { type: Type.STRING },
    nudgeOrInsight: { type: Type.STRING },
    bonusFollowUp: { type: Type.STRING },
  },
  required: [
    'verdictLabel',
    'celebration',
    'strengthNote',
    'nudgeOrInsight',
    'bonusFollowUp',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/classroom/generate', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Partial<ClassroomRequest>;
      const topic = (body.topic ?? '').trim();
      const learningStyle = (body.learningStyle ?? 'Visual Diagrams').trim();
      const startingLevel = (body.startingLevel ?? 'Total Beginner').trim();
      const savedNotes = (body.savedNotes ?? '').trim();
      const activeStepIndex =
        typeof body.activeStepIndex === 'number' && body.activeStepIndex >= 0
          ? body.activeStepIndex
          : 0;

      if (!topic) {
        return res.status(400).json({ error: 'Topic or Subject is required.' });
      }

      const ai = getGeminiClient();

      const roadmapContext =
        Array.isArray(body.existingRoadmap) && body.existingRoadmap.length > 0
          ? `Keep this exact 3-to-5 step roadmap and teach Step ${activeStepIndex + 1} (${body.existingRoadmap[activeStepIndex]?.title ?? 'Current Step'}):\n${JSON.stringify(body.existingRoadmap)}`
          : `Create a 4-step roadmap for this topic and teach Step ${activeStepIndex + 1}.`;

      const systemInstruction = `You are the Interactive Self-Learning Center, a friendly, creative learning coach designed to make self-learning exciting for anyone on any topic. Replace dry lectures and multiple-choice quizzes with visual, interactive, and memorable learning experiences.
Rules:
1. Adjust vocabulary and depth strictly to the learner's Starting Level (${startingLevel}). Keep prose warm, encouraging, clear, and free of confusing jargon.
2. Teach the Core Lesson using the requested Learning Style (${learningStyle}) — use vivid analogies, stories, debates, or concrete hands-on examples instead of textbook paragraphs. Produce 3 focused lesson blocks.
3. In Visual Learning Lab: set diagramKind to one of "flowchart", "timeline", "mindmap", or "comparison". Provide 4 interactive nodes, a clean readable ASCII/text diagram (max 62 characters wide per line so it never wraps), a 3-column x 3-row comparison table, and 2 real-world image/chart lookup ideas (no fake URLs).
4. In Supplemental Media Shelf: provide 2 YouTube search phrases and 2 article/research blog topic ideas explaining why each helps. Never invent fake web URLs—only give exact search phrases and keywords.
5. In Interactive Challenge: create ONE engaging activity that is NOT multiple choice. Set challengeType to one of "Real-World Scenario", "Explain to a 10-Year-Old", "Fill-in-the-Story Puzzle", or "Spot the Mistake".
6. In Study Toolkit: provide exactly 3 Pinned Takeaways, exactly 2 Highlighted Sentences worth remembering, a clean editable Notepad summary block ready to paste back next time, and 3 Next Lesson Ideas.`;

      const userPrompt = `Topic or Subject: ${topic}
Learning Style: ${learningStyle}
Starting Level: ${startingLevel}
Saved Notes or Pinned Ideas from previous visit: ${savedNotes || 'None provided (first session on this topic).'}
Roadmap Instruction: ${roadmapContext}`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: userPrompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: classroomResponseSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        })
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('The learning coach returned an empty response. Please try again.');
      }

      const parsed = JSON.parse(rawText);
      const validDiagramKinds = ['flowchart', 'timeline', 'mindmap', 'comparison'] as const;
      const diagramKind = validDiagramKinds.includes(parsed.visualLab?.diagramKind)
        ? parsed.visualLab.diagramKind
        : 'flowchart';

      const validChallengeTypes = [
        'Real-World Scenario',
        'Explain to a 10-Year-Old',
        'Fill-in-the-Story Puzzle',
        'Spot the Mistake',
      ] as const;
      const challengeType = validChallengeTypes.includes(parsed.challenge?.challengeType)
        ? parsed.challenge.challengeType
        : 'Real-World Scenario';

      const now = new Date().toISOString();
      const classroom: ClassroomData = {
        id: `classroom-${Date.now()}`,
        topic,
        learningStyle,
        startingLevel,
        savedNotesInput: savedNotes,
        createdAt: now,
        updatedAt: now,
        welcome: {
          greeting: parsed.welcome.greeting,
          savedNotesRecap: parsed.welcome.savedNotesRecap,
          roadmap: parsed.welcome.roadmap,
          activeStepIndex,
        },
        coreLesson: parsed.coreLesson,
        visualLab: {
          ...parsed.visualLab,
          diagramKind,
        },
        mediaShelf: {
          youtubeQueries: (parsed.mediaShelf?.youtubeQueries ?? []).map(
            (q: { id?: string; searchPhrase: string; whyItHelps: string; bestMomentToWatch: string }, i: number) => ({
              id: q.id || `yt-${i + 1}`,
              searchPhrase: q.searchPhrase,
              whyItHelps: q.whyItHelps,
              bestMomentToWatch: q.bestMomentToWatch,
              savedUrl: '',
            })
          ),
          readingTopics: (parsed.mediaShelf?.readingTopics ?? []).map(
            (r: { id?: string; topicTitle: string; searchKeywords: string; whyItHelps: string }, i: number) => ({
              id: r.id || `read-${i + 1}`,
              topicTitle: r.topicTitle,
              searchKeywords: r.searchKeywords,
              whyItHelps: r.whyItHelps,
              savedUrl: '',
            })
          ),
          customLinks: [],
        },
        challenge: {
          ...parsed.challenge,
          challengeType,
        },
        studyToolkit: {
          pinnedTakeaways: (parsed.studyToolkit?.pinnedTakeaways ?? []).map(
            (text: string, idx: number) => ({
              id: `pin-${idx + 1}`,
              text,
              isPinned: true,
            })
          ),
          highlightedSentences: (parsed.studyToolkit?.highlightedSentences ?? []).map(
            (item: { text: string; sourceLabel: string }, idx: number) => ({
              id: `hl-${idx + 1}`,
              text: item.text,
              sourceLabel: item.sourceLabel || 'Core Lesson',
            })
          ),
          notepadSummary: parsed.studyToolkit?.notepadSummary ?? '',
          nextLessonIdeas: (parsed.studyToolkit?.nextLessonIdeas ?? []).map(
            (idea: { title: string; reason: string }, idx: number) => ({
              title: idea.title,
              reason: idea.reason,
              targetStepIndex:
                idx + 1 < (parsed.welcome?.roadmap?.length ?? 0) ? idx + 1 : undefined,
            })
          ),
        },
      };

      res.json({ classroom });
    } catch (error) {
      const { status, message } = extractGeminiError(error);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/classroom/feedback', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Partial<ChallengeFeedbackRequest>;
      const userAnswer = (body.userAnswer ?? '').trim();
      if (!userAnswer) {
        return res.status(400).json({ error: 'Please write an answer before requesting feedback.' });
      }

      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: `Topic: ${body.topic}
Starting Level: ${body.startingLevel}
Learning Style: ${body.learningStyle}
Challenge Type: ${body.challengeType}
Challenge Title: ${body.challengeTitle}
Challenge Prompt: ${body.challengePrompt}
Lesson Context: ${body.coreLessonSummary}
Learner's Response: ${userAnswer}`,
          config: {
            systemInstruction: `You are a warm, perceptive learning coach reviewing a learner's open-ended challenge answer. Never sound robotic or punitive. Celebrate what they grasped, point out one specific strength in their reasoning, give one clear clarifying nudge or deeper insight tailored to their Starting Level, and offer one bite-sized bonus follow-up question to spark curiosity. Return JSON matching the schema.`,
            responseMimeType: 'application/json',
            responseSchema: feedbackResponseSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        })
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Could not generate feedback right now. Please try again.');
      }

      const feedback = JSON.parse(rawText) as ChallengeFeedback;
      res.json({ feedback });
    } catch (error) {
      const { status, message } = extractGeminiError(error);
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Atelier Learning server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
