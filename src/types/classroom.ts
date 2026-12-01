export type LearningStyleOption =
  | 'Visual Diagrams'
  | 'Storytelling'
  | 'Real-World Debate'
  | 'Step-by-Step Analogies'
  | 'Mix of Everything';

export type StartingLevelOption =
  | 'Total Beginner'
  | 'Casual Explorer'
  | 'Deep-Dive Learner';

export interface ClassroomRequest {
  topic: string;
  learningStyle: string;
  startingLevel: string;
  savedNotes: string;
  activeStepIndex?: number;
  existingRoadmap?: RoadmapStep[];
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
}

export interface LessonBlock {
  heading: string;
  narrative: string;
  keyExample: string;
  quickCheckQuestion: string;
}

export interface CoreLessonData {
  stepTitle: string;
  styleLabel: string;
  openingHook: string;
  blocks: LessonBlock[];
  takeawayBridge: string;
}

export interface VisualDiagramNode {
  id: string;
  label: string;
  role: string;
  detail: string;
  metricOrValue: string;
}

export interface RealWorldVisualSuggestion {
  title: string;
  searchPhrase: string;
  whatToLookFor: string;
}

export interface VisualLabData {
  title: string;
  diagramKind: 'flowchart' | 'timeline' | 'mindmap' | 'comparison';
  caption: string;
  nodes: VisualDiagramNode[];
  asciiDiagram: string;
  comparisonTable: {
    headers: string[];
    rows: string[][];
  };
  realWorldImageIdeas: RealWorldVisualSuggestion[];
}

export interface YouTubeShelfItem {
  id: string;
  searchPhrase: string;
  whyItHelps: string;
  bestMomentToWatch: string;
  savedUrl: string;
}

export interface ReadingShelfItem {
  id: string;
  topicTitle: string;
  searchKeywords: string;
  whyItHelps: string;
  savedUrl: string;
}

export interface CustomSavedLink {
  id: string;
  label: string;
  url: string;
}

export interface MediaShelfData {
  youtubeQueries: YouTubeShelfItem[];
  readingTopics: ReadingShelfItem[];
  customLinks: CustomSavedLink[];
}

export interface InteractiveChallengeData {
  challengeType:
    | 'Real-World Scenario'
    | 'Explain to a 10-Year-Old'
    | 'Fill-in-the-Story Puzzle'
    | 'Spot the Mistake';
  title: string;
  prompt: string;
  starterHint: string;
  sampleStrongAnswer: string;
}

export interface ChallengeFeedback {
  verdictLabel: string;
  celebration: string;
  strengthNote: string;
  nudgeOrInsight: string;
  bonusFollowUp: string;
}

export interface PinnedTakeaway {
  id: string;
  text: string;
  isPinned: boolean;
}

export interface HighlightedSentence {
  id: string;
  text: string;
  sourceLabel: string;
}

export interface NextLessonIdea {
  title: string;
  reason: string;
  targetStepIndex?: number;
}

export interface StudyToolkitData {
  pinnedTakeaways: PinnedTakeaway[];
  highlightedSentences: HighlightedSentence[];
  notepadSummary: string;
  nextLessonIdeas: NextLessonIdea[];
}

export interface StepLessonBundle {
  coreLesson: CoreLessonData;
  visualLab: VisualLabData;
  challenge: InteractiveChallengeData;
}

export interface ClassroomData {
  id: string;
  topic: string;
  learningStyle: string;
  startingLevel: string;
  savedNotesInput: string;
  createdAt: string;
  updatedAt: string;
  coverImage?: string;
  isCurated?: boolean;
  welcome: {
    greeting: string;
    savedNotesRecap: string;
    roadmap: RoadmapStep[];
    activeStepIndex: number;
  };
  coreLesson: CoreLessonData;
  visualLab: VisualLabData;
  mediaShelf: MediaShelfData;
  challenge: InteractiveChallengeData;
  studyToolkit: StudyToolkitData;
  stepBundles?: Record<number, StepLessonBundle>;
}

export interface ChallengeFeedbackRequest {
  topic: string;
  startingLevel: string;
  learningStyle: string;
  challengeType: string;
  challengeTitle: string;
  challengePrompt: string;
  coreLessonSummary: string;
  userAnswer: string;
}
