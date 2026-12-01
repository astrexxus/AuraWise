import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addHighlightedSentence,
  addPinnedTakeaway,
  buildSearchUrl,
  buildSessionResumeNotes,
  normalizeSavedUrl,
  removeHighlightedSentence,
  switchClassroomStep,
  togglePinTakeaway,
  upsertSavedClassroom,
  validateClassroomRequest,
} from './classroomLogic';
import type { ClassroomData } from '../types/classroom';

function makeMockClassroom(): ClassroomData {
  return {
    id: 'test-1',
    topic: 'How Electricity Works',
    learningStyle: 'Step-by-Step Analogies',
    startingLevel: 'Total Beginner',
    savedNotesInput: '',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    welcome: {
      greeting: 'Welcome!',
      savedNotesRecap: 'Fresh start.',
      activeStepIndex: 0,
      roadmap: [
        { stepNumber: 1, title: 'Charge & Voltage', summary: 'Pressure in pipes', estimatedMinutes: 8 },
        { stepNumber: 2, title: 'Current & Resistance', summary: 'Flow and bottlenecks', estimatedMinutes: 10 },
      ],
    },
    coreLesson: {
      stepTitle: 'Charge & Voltage',
      styleLabel: 'Step-by-Step Analogies',
      openingHook: 'Think of voltage like water pressure.',
      blocks: [
        {
          heading: 'Pressure starts the push',
          narrative: 'Electrons need a push to move.',
          keyExample: 'A 9V battery pushes harder than a 1.5V cell.',
          quickCheckQuestion: 'What happens if the loop breaks?',
        },
      ],
      takeawayBridge: 'Now picture it in the lab.',
    },
    visualLab: {
      title: 'Water Pipe Analogy',
      diagramKind: 'flowchart',
      caption: 'Battery pushes electrons around a closed loop.',
      nodes: [],
      asciiDiagram: '[Battery] -> [Bulb] -> [Battery]',
      comparisonTable: { headers: ['Concept', 'Water'], rows: [['Voltage', 'Pressure']] },
      realWorldImageIdeas: [],
    },
    mediaShelf: {
      youtubeQueries: [
        {
          id: 'yt-1',
          searchPhrase: 'voltage current resistance water analogy animation',
          whyItHelps: 'Shows pressure clearly.',
          bestMomentToWatch: 'First 2 minutes',
          savedUrl: 'https://www.youtube.com/watch?v=abc123',
        },
      ],
      readingTopics: [
        {
          id: 'read-1',
          topicTitle: 'Beginner guide to closed circuits',
          searchKeywords: 'closed vs open electrical circuit beginner diagram',
          whyItHelps: 'Reinforces loop rules.',
          savedUrl: '',
        },
      ],
      customLinks: [],
    },
    challenge: {
      challengeType: 'Explain to a 10-Year-Old',
      title: 'Explain Voltage',
      prompt: 'Describe voltage without math.',
      starterHint: 'Use a water slide.',
      sampleStrongAnswer: 'Voltage is how high the water slide is.',
    },
    studyToolkit: {
      pinnedTakeaways: [
        { id: 'p1', text: 'Voltage is electrical push.', isPinned: true },
        { id: 'p2', text: 'Circuits must be closed.', isPinned: false },
      ],
      highlightedSentences: [
        { id: 'h1', text: 'No closed loop, no continuous flow.', sourceLabel: 'Core Lesson' },
      ],
      notepadSummary: 'Learned that voltage acts like water pressure.',
      nextLessonIdeas: [{ title: 'Current & Resistance', reason: 'Continue to Step 2', targetStepIndex: 1 }],
    },
    stepBundles: {
      1: {
        coreLesson: {
          stepTitle: 'Current & Resistance',
          styleLabel: 'Step-by-Step Analogies',
          openingHook: 'Now let us narrow the pipe.',
          blocks: [],
          takeawayBridge: 'See the resistance chart.',
        },
        visualLab: {
          title: 'Narrow Pipe Resistance',
          diagramKind: 'comparison',
          caption: 'Narrow pipes resist flow.',
          nodes: [],
          asciiDiagram: '[Wide Pipe] vs [Narrow Pipe]',
          comparisonTable: { headers: ['Part', 'Role'], rows: [['Resistor', 'Slows flow']] },
          realWorldImageIdeas: [],
        },
        challenge: {
          challengeType: 'Real-World Scenario',
          title: 'Dimmer Switch',
          prompt: 'How does a dimmer lower brightness?',
          starterHint: 'Think about pipe width.',
          sampleStrongAnswer: 'It increases resistance.',
        },
      },
    },
  };
}

test('validateClassroomRequest rejects blank topic and accepts valid input', () => {
  const invalid = validateClassroomRequest({
    topic: '   ',
    learningStyle: 'Visual Diagrams',
    startingLevel: 'Total Beginner',
    savedNotes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.topic);

  const valid = validateClassroomRequest({
    topic: 'Ancient Rome',
    learningStyle: 'Storytelling',
    startingLevel: 'Casual Explorer',
    savedNotes: 'Remembered aqueducts',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('normalizeSavedUrl prepends https and blocks unsafe or malformed URLs', () => {
  const addedScheme = normalizeSavedUrl('youtube.com/watch?v=123');
  assert.equal(addedScheme.valid, true);
  assert.equal(addedScheme.url, 'https://youtube.com/watch?v=123');

  const blocked = normalizeSavedUrl('javascript:alert(1)');
  assert.equal(blocked.valid, false);

  const empty = normalizeSavedUrl('   ');
  assert.equal(empty.valid, false);
});

test('study toolkit pin and highlight mutations avoid duplicates and toggle cleanly', () => {
  const initialPins = [{ id: 'p1', text: 'Voltage pushes charge.', isPinned: true }];
  const toggled = togglePinTakeaway(initialPins, 'p1');
  assert.equal(toggled[0].isPinned, false);

  const withDup = addPinnedTakeaway(initialPins, 'voltage pushes charge.');
  assert.equal(withDup.length, 1);

  const withNew = addPinnedTakeaway(initialPins, 'Current is flow rate.');
  assert.equal(withNew.length, 2);

  const highlights = addHighlightedSentence([], 'Loop must be closed.', 'Core Lesson');
  assert.equal(highlights.length, 1);
  const removed = removeHighlightedSentence(highlights, highlights[0].id);
  assert.equal(removed.length, 0);
});

test('buildSessionResumeNotes formats pinned takeaways, highlights, notepad, and saved links', () => {
  const classroom = makeMockClassroom();
  const text = buildSessionResumeNotes(classroom);

  assert.match(text, /Classroom: How Electricity Works/);
  assert.match(text, /Step 1 — Charge & Voltage/);
  assert.match(text, /- Voltage is electrical push\./);
  assert.equal(text.includes('Circuits must be closed.'), false);
  assert.match(text, /"No closed loop, no continuous flow\."/);
  assert.match(text, /Learned that voltage acts like water pressure\./);
  assert.match(text, /https:\/\/www\.youtube\.com\/watch\?v=abc123/);
});

test('switchClassroomStep switches to precomputed step bundle while preserving study toolkit', () => {
  const classroom = makeMockClassroom();
  const next = switchClassroomStep(classroom, 1);

  assert.equal(next.welcome.activeStepIndex, 1);
  assert.equal(next.coreLesson.stepTitle, 'Current & Resistance');
  assert.equal(next.studyToolkit.notepadSummary, classroom.studyToolkit.notepadSummary);
  assert.equal(next.mediaShelf.youtubeQueries[0].savedUrl, 'https://www.youtube.com/watch?v=abc123');
});

test('upsertSavedClassroom keeps newest at top and deduplicates by id', () => {
  const c1 = makeMockClassroom();
  const c2 = { ...makeMockClassroom(), id: 'test-2', topic: 'Ancient Rome' };
  const list1 = upsertSavedClassroom([c1], c2);
  assert.equal(list1[0].id, 'test-2');
  const list2 = upsertSavedClassroom(list1, { ...c1, topic: 'Updated Electricity' });
  assert.equal(list2.length, 2);
  assert.equal(list2[0].topic, 'Updated Electricity');
});

test('buildSearchUrl encodes search phrases safely', () => {
  assert.equal(
    buildSearchUrl('youtube', 'how batteries work'),
    'https://www.youtube.com/results?search_query=how%20batteries%20work'
  );
  assert.equal(
    buildSearchUrl('web', 'Roman aqueduct engineering'),
    'https://www.google.com/search?q=Roman%20aqueduct%20engineering'
  );
});
