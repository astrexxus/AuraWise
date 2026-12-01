import type {
  ClassroomData,
  ClassroomRequest,
  HighlightedSentence,
  PinnedTakeaway,
} from '../types/classroom';

export interface ValidationResult {
  valid: boolean;
  errors: {
    topic?: string;
    learningStyle?: string;
    startingLevel?: string;
  };
}

export function validateClassroomRequest(input: ClassroomRequest): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const trimmedTopic = input.topic.trim();
  const trimmedStyle = input.learningStyle.trim();
  const trimmedLevel = input.startingLevel.trim();

  if (!trimmedTopic) {
    errors.topic = 'Please enter a topic or subject to explore.';
  } else if (trimmedTopic.length < 2) {
    errors.topic = 'Topic should be at least 2 characters long.';
  }

  if (!trimmedStyle) {
    errors.learningStyle = 'Please choose or enter a learning style.';
  }

  if (!trimmedLevel) {
    errors.startingLevel = 'Please choose or enter your starting level.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeSavedUrl(rawUrl: string): {
  valid: boolean;
  url: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, url: '', error: 'Please paste a link before saving.' };
  }

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return { valid: false, url: '', error: 'Only web links (http or https) can be saved.' };
  }

  const candidate =
    lower.startsWith('http://') || lower.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { valid: false, url: '', error: 'Please enter a valid web address (e.g. youtube.com/...).' };
    }
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false, url: '', error: 'Please enter a valid web address.' };
  }
}

export function togglePinTakeaway(
  takeaways: PinnedTakeaway[],
  id: string
): PinnedTakeaway[] {
  return takeaways.map((item) =>
    item.id === id ? { ...item, isPinned: !item.isPinned } : item
  );
}

export function addPinnedTakeaway(
  takeaways: PinnedTakeaway[],
  rawText: string
): PinnedTakeaway[] {
  const text = rawText.trim();
  if (!text) return takeaways;
  const duplicate = takeaways.some(
    (item) => item.text.toLowerCase() === text.toLowerCase()
  );
  if (duplicate) return takeaways;

  return [
    ...takeaways,
    {
      id: `pin-custom-${Date.now()}-${takeaways.length + 1}`,
      text,
      isPinned: true,
    },
  ];
}

export function addHighlightedSentence(
  sentences: HighlightedSentence[],
  rawText: string,
  sourceLabel = 'My Highlight'
): HighlightedSentence[] {
  const text = rawText.trim();
  if (!text) return sentences;
  const duplicate = sentences.some(
    (item) => item.text.toLowerCase() === text.toLowerCase()
  );
  if (duplicate) return sentences;

  return [
    ...sentences,
    {
      id: `hl-custom-${Date.now()}-${sentences.length + 1}`,
      text,
      sourceLabel: sourceLabel.trim() || 'My Highlight',
    },
  ];
}

export function removeHighlightedSentence(
  sentences: HighlightedSentence[],
  id: string
): HighlightedSentence[] {
  return sentences.filter((item) => item.id !== id);
}

export function buildSessionResumeNotes(classroom: ClassroomData): string {
  const activeStep = classroom.welcome.roadmap[classroom.welcome.activeStepIndex];
  const pinnedLines = classroom.studyToolkit.pinnedTakeaways
    .filter((t) => t.isPinned)
    .map((t) => `- ${t.text}`);

  const highlightLines = classroom.studyToolkit.highlightedSentences.map(
    (h) => `- "${h.text}" (${h.sourceLabel})`
  );

  const savedLinks = [
    ...classroom.mediaShelf.youtubeQueries
      .filter((q) => q.savedUrl.trim())
      .map((q) => `- Video (${q.searchPhrase}): ${q.savedUrl}`),
    ...classroom.mediaShelf.readingTopics
      .filter((r) => r.savedUrl.trim())
      .map((r) => `- Reading (${r.topicTitle}): ${r.savedUrl}`),
    ...classroom.mediaShelf.customLinks.map((c) => `- ${c.label}: ${c.url}`),
  ];

  const sections: string[] = [
    `Classroom: ${classroom.topic} (${classroom.startingLevel} · ${classroom.learningStyle})`,
    activeStep
      ? `Last Completed / Current Step: Step ${activeStep.stepNumber} — ${activeStep.title}`
      : '',
    '',
    'Pinned Takeaways:',
    ...(pinnedLines.length > 0 ? pinnedLines : ['- (None pinned yet)']),
    '',
    'Highlighted Sentences:',
    ...(highlightLines.length > 0 ? highlightLines : ['- (None highlighted yet)']),
    '',
    'My Notepad:',
    classroom.studyToolkit.notepadSummary.trim() || '(No personal notes recorded yet)',
  ];

  if (savedLinks.length > 0) {
    sections.push('', 'Saved Study Shelf Links:', ...savedLinks);
  }

  return sections.filter((line, i, arr) => !(line === '' && arr[i - 1] === '')).join('\n');
}

export function switchClassroomStep(
  classroom: ClassroomData,
  stepIndex: number
): ClassroomData {
  if (
    stepIndex < 0 ||
    stepIndex >= classroom.welcome.roadmap.length
  ) {
    return classroom;
  }

  const bundle = classroom.stepBundles?.[stepIndex];
  if (!bundle) {
    return {
      ...classroom,
      updatedAt: new Date().toISOString(),
      welcome: {
        ...classroom.welcome,
        activeStepIndex: stepIndex,
      },
    };
  }

  return {
    ...classroom,
    updatedAt: new Date().toISOString(),
    welcome: {
      ...classroom.welcome,
      activeStepIndex: stepIndex,
    },
    coreLesson: bundle.coreLesson,
    visualLab: bundle.visualLab,
    challenge: bundle.challenge,
  };
}

export function upsertSavedClassroom(
  existing: ClassroomData[],
  classroom: ClassroomData,
  maxItems = 12
): ClassroomData[] {
  const filtered = existing.filter((item) => item.id !== classroom.id);
  return [classroom, ...filtered].slice(0, maxItems);
}

export function buildSearchUrl(platform: 'youtube' | 'web', query: string): string {
  const encoded = encodeURIComponent(query.trim());
  if (platform === 'youtube') {
    return `https://www.youtube.com/results?search_query=${encoded}`;
  }
  return `https://www.google.com/search?q=${encoded}`;
}
