import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Compass, Sparkles, Trash2 } from 'lucide-react';
import type {
  ClassroomData,
  ClassroomRequest,
  LearningStyleOption,
  StartingLevelOption,
} from '../types/classroom';
import { CURATED_CLASSROOMS, HERO_WORKBENCH_IMAGE } from '../data/seedClassrooms';
import { validateClassroomRequest } from '../utils/classroomLogic';

interface SetupStudioProps {
  savedClassrooms: ClassroomData[];
  initialDraft: ClassroomRequest;
  isGenerating: boolean;
  apiError: string | null;
  onSubmitGenerate: (req: ClassroomRequest) => void;
  onSelectClassroom: (classroom: ClassroomData) => void;
  onDeleteSavedClassroom: (id: string) => void;
  formRef?: React.RefObject<HTMLFormElement | null>;
}

const LEARNING_STYLES: LearningStyleOption[] = [
  'Visual Diagrams',
  'Storytelling',
  'Real-World Debate',
  'Step-by-Step Analogies',
  'Mix of Everything',
];

const STARTING_LEVELS: StartingLevelOption[] = [
  'Total Beginner',
  'Casual Explorer',
  'Deep-Dive Learner',
];

const QUICK_TOPICS = [
  'How Electricity Works',
  'Ancient Rome',
  'Personal Budgeting',
  'How Photosynthesis Works',
  'Jazz Improvisation Basics',
];

export const SetupStudio: React.FC<SetupStudioProps> = ({
  savedClassrooms,
  initialDraft,
  isGenerating,
  apiError,
  onSubmitGenerate,
  onSelectClassroom,
  onDeleteSavedClassroom,
  formRef,
}) => {
  const [topic, setTopic] = useState(initialDraft.topic);
  const [selectedStyle, setSelectedStyle] = useState(
    LEARNING_STYLES.includes(initialDraft.learningStyle as LearningStyleOption)
      ? initialDraft.learningStyle
      : 'Custom'
  );
  const [customStyle, setCustomStyle] = useState(
    LEARNING_STYLES.includes(initialDraft.learningStyle as LearningStyleOption)
      ? ''
      : initialDraft.learningStyle
  );
  const [selectedLevel, setSelectedLevel] = useState(
    STARTING_LEVELS.includes(initialDraft.startingLevel as StartingLevelOption)
      ? initialDraft.startingLevel
      : 'Custom'
  );
  const [customLevel, setCustomLevel] = useState(
    STARTING_LEVELS.includes(initialDraft.startingLevel as StartingLevelOption)
      ? ''
      : initialDraft.startingLevel
  );
  const [savedNotes, setSavedNotes] = useState(initialDraft.savedNotes);
  const [showNotesField, setShowNotesField] = useState(Boolean(initialDraft.savedNotes.trim()));
  const [validationErrors, setValidationErrors] = useState<{
    topic?: string;
    learningStyle?: string;
    startingLevel?: string;
  }>({});

  const effectiveStyle = selectedStyle === 'Custom' ? customStyle : selectedStyle;
  const effectiveLevel = selectedLevel === 'Custom' ? customLevel : selectedLevel;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request: ClassroomRequest = {
      topic,
      learningStyle: effectiveStyle,
      startingLevel: effectiveLevel,
      savedNotes,
    };
    const check = validateClassroomRequest(request);
    setValidationErrors(check.errors);
    if (!check.valid) return;
    onSubmitGenerate(request);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      {/* Hero & Classroom Composer Split */}
      <section
        id="classroom-composer"
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch"
      >
        {/* Left: Editorial Welcome & Workbench Photo */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-medium text-sky-700">
              Interactive Self-Learning Center
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              Turn any curiosity into a hands-on personal classroom.
            </h1>
            <p className="text-base leading-relaxed text-slate-600 max-w-prose">
              Skip dry lectures and multiple-choice drills. Explore any topic through visual
              diagrams, stories, active challenges, curated media shelves, and reusable notes
              that pick up right where you left off.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-video lg:aspect-auto lg:flex-1 min-h-[220px]">
            <img
              src={HERO_WORKBENCH_IMAGE}
              alt="Sunlit study desk with an open science sketchbook, ruler, pen, and index cards"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent p-5">
              <p className="text-sm font-medium text-white">
                Built for learners, families, and friends exploring together.
              </p>
            </div>
          </div>
        </div>

        {/* Right: 4-Input Classroom Composer */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="h-full rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-900">
                  Design Your Classroom
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Tell your learning coach what you want to explore and how you learn best today.
                </p>
              </div>

              {apiError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <p className="font-semibold">Could not open custom classroom</p>
                  <p className="mt-1">{apiError}</p>
                </div>
              )}

              {/* Input 1: Topic or Subject */}
              <div className="space-y-2">
                <label
                  htmlFor="topic-input"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Topic or Subject
                </label>
                <input
                  id="topic-input"
                  type="text"
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    if (validationErrors.topic) {
                      setValidationErrors((prev) => ({ ...prev, topic: undefined }));
                    }
                  }}
                  placeholder="e.g., How Electricity Works, Ancient Rome, Personal Budgeting..."
                  aria-invalid={Boolean(validationErrors.topic)}
                  aria-describedby={validationErrors.topic ? 'topic-error' : undefined}
                  className={`w-full rounded-lg border px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-700/20 ${
                    validationErrors.topic
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-sky-700'
                  }`}
                />
                {validationErrors.topic && (
                  <p id="topic-error" role="alert" className="text-sm font-medium text-red-700">
                    {validationErrors.topic}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs text-slate-500">Try:</span>
                  {QUICK_TOPICS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setTopic(suggestion);
                        setValidationErrors((prev) => ({ ...prev, topic: undefined }));
                      }}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input 2 & 3: Learning Style & Starting Level */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="learning-style-select"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Learning Style
                  </label>
                  <select
                    id="learning-style-select"
                    value={selectedStyle}
                    onChange={(e) => {
                      setSelectedStyle(e.target.value);
                      setValidationErrors((prev) => ({ ...prev, learningStyle: undefined }));
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                  >
                    {LEARNING_STYLES.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                    <option value="Custom">Custom style (type your own)...</option>
                  </select>
                  {selectedStyle === 'Custom' && (
                    <input
                      type="text"
                      aria-label="Custom learning style"
                      value={customStyle}
                      onChange={(e) => {
                        setCustomStyle(e.target.value);
                        setValidationErrors((prev) => ({ ...prev, learningStyle: undefined }));
                      }}
                      placeholder="e.g., Cooking metaphors or Socratic Q&A"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                    />
                  )}
                  {validationErrors.learningStyle && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {validationErrors.learningStyle}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="starting-level-select"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Starting Level
                  </label>
                  <select
                    id="starting-level-select"
                    value={selectedLevel}
                    onChange={(e) => {
                      setSelectedLevel(e.target.value);
                      setValidationErrors((prev) => ({ ...prev, startingLevel: undefined }));
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                  >
                    {STARTING_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                    <option value="Custom">Custom level (type your own)...</option>
                  </select>
                  {selectedLevel === 'Custom' && (
                    <input
                      type="text"
                      aria-label="Custom starting level"
                      value={customLevel}
                      onChange={(e) => {
                        setCustomLevel(e.target.value);
                        setValidationErrors((prev) => ({ ...prev, startingLevel: undefined }));
                      }}
                      placeholder="e.g., Curious 12-year-old or Hobbyist"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                    />
                  )}
                  {validationErrors.startingLevel && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {validationErrors.startingLevel}
                    </p>
                  )}
                </div>
              </div>

              {/* Input 4: Saved Notes or Pinned Ideas (Optional) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="saved-notes-input"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Saved Notes or Pinned Ideas{' '}
                    <span className="font-normal text-slate-500">(Optional)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowNotesField((v) => !v)}
                    aria-expanded={showNotesField}
                    className="text-xs font-medium text-sky-700 hover:text-sky-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showNotesField ? 'Hide notes box' : 'Paste notes from last visit'}
                  </button>
                </div>

                {showNotesField ? (
                  <textarea
                    id="saved-notes-input"
                    rows={3}
                    value={savedNotes}
                    onChange={(e) => setSavedNotes(e.target.value)}
                    placeholder="Paste your Notepad summary, pinned takeaways, or unanswered questions from last time so the classroom remembers where you left off..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                  />
                ) : (
                  <p className="text-xs text-slate-500">
                    Returning to a subject? Expand to paste notes from your Study Toolkit so your
                    classroom picks up right where you stopped.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                Builds a 6-part dashboard: Roadmap, Lesson, Visual Lab, Media Shelf, Challenge & Toolkit.
              </p>
              <button
                type="submit"
                disabled={isGenerating}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Building Classroom...</span>
                  </>
                ) : (
                  <>
                    <span>Open Classroom</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Curated Sample Classrooms */}
      <section id="curated-classrooms" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Ready-to-Explore Sample Classrooms
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Jump straight into a complete interactive classroom—zero wait, ready for solo or family study.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {CURATED_CLASSROOMS.length} complete classrooms
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CURATED_CLASSROOMS.map((classroom) => (
            <article
              key={classroom.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                {classroom.coverImage ? (
                  <img
                    src={classroom.coverImage}
                    alt={`${classroom.topic} visual preview`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-500">
                    <BookOpen className="h-8 w-8" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span>{classroom.startingLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{classroom.learningStyle}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {classroom.topic}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {classroom.welcome.roadmap[0]?.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectClassroom(classroom)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-sky-700 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enter {classroom.topic}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Saved Classroom Library (Resumable Sessions) */}
      <section id="saved-library" className="space-y-5">
        <div className="flex items-end justify-between border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Your Saved Classrooms
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Your notes, pinned takeaways, and saved media links stay right here in your browser.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            {savedClassrooms.length} saved
          </span>
        </div>

        {savedClassrooms.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <Compass className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              No saved classrooms yet
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Open any sample classroom above or enter your own topic to save your progress automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {savedClassrooms.map((saved) => {
              const step = saved.welcome.roadmap[saved.welcome.activeStepIndex];
              return (
                <div
                  key={saved.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate">
                        {saved.startingLevel} · {saved.learningStyle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteSavedClassroom(saved.id)}
                        aria-label={`Remove ${saved.topic} from saved classrooms`}
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-700 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {saved.topic}
                    </h3>
                    {step && (
                      <p className="text-xs text-slate-600 flex items-center gap-1.5 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>
                          Step {step.stepNumber} of {saved.welcome.roadmap.length}: {step.title}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectClassroom(saved)}
                    className="inline-flex items-center justify-between rounded-lg bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-900 hover:bg-sky-50 hover:text-sky-800 transition-colors cursor-pointer"
                  >
                    <span>Resume Classroom</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* How It Works (Clean 3-step summary) */}
      <section id="how-it-works" className="border-t border-slate-200 pt-10">
        <h2 className="font-display text-xl font-semibold text-slate-900">
          How Every Classroom Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-sky-700 tabular-nums">01</p>
            <h3 className="text-base font-semibold text-slate-900">
              Tailored Style & Visual Lab
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Every subject adapts to your level and style—pairing bite-sized stories or analogies
              with clickable diagrams, ASCII charts, and comparison tables.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-sky-700 tabular-nums">02</p>
            <h3 className="text-base font-semibold text-slate-900">
              Active Non-Quiz Challenges
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Lock in what you learned with real-world scenarios, spot-the-mistake puzzles, and
              teach-it-back prompts reviewed by your learning coach.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-sky-700 tabular-nums">03</p>
            <h3 className="text-base font-semibold text-slate-900">
              Media Shelf & Reusable Notepad
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Save favorite video and article links directly to your shelf, pin takeaways, and copy
              a clean session notepad to resume anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
