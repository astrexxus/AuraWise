import { useEffect, useRef, useState } from 'react';
import type {
  ClassroomData,
  ClassroomRequest,
  NextLessonIdea,
} from './types/classroom';
import { CURATED_CLASSROOMS } from './data/seedClassrooms';
import {
  addHighlightedSentence,
  addPinnedTakeaway,
  buildSessionResumeNotes,
  removeHighlightedSentence,
  switchClassroomStep,
  togglePinTakeaway,
  upsertSavedClassroom,
} from './utils/classroomLogic';
import { TopBar } from './components/TopBar';
import { SetupStudio } from './components/SetupStudio';
import { ClassroomDashboard } from './components/ClassroomDashboard';

const STORAGE_KEY = 'atelier_learning_saved_classrooms_v1';

function loadSavedClassrooms(): ClassroomData[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClassroomData[]) : [];
  } catch {
    return [];
  }
}

function saveClassroomsToStorage(items: ClassroomData[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const DEFAULT_DRAFT: ClassroomRequest = {
  topic: '',
  learningStyle: 'Visual Diagrams',
  startingLevel: 'Total Beginner',
  savedNotes: '',
};

export default function App() {
  const [savedClassrooms, setSavedClassrooms] = useState<ClassroomData[]>(() =>
    loadSavedClassrooms()
  );
  const [activeClassroom, setActiveClassroom] = useState<ClassroomData | null>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const savedList = loadSavedClassrooms();
      const existing = savedList.find((c) => c.id === CURATED_CLASSROOMS[0].id);
      return existing ?? CURATED_CLASSROOMS[0];
    }
    return null;
  });

  const [draftRequest, setDraftRequest] = useState<ClassroomRequest>(DEFAULT_DRAFT);
  const [setupKey, setSetupKey] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSwitchingStep, setIsSwitchingStep] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);

  const composerFormRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    saveClassroomsToStorage(savedClassrooms);
  }, [savedClassrooms]);

  const updateClassroomState = (updater: (prev: ClassroomData) => ClassroomData) => {
    setActiveClassroom((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      setSavedClassrooms((list) => upsertSavedClassroom(list, next));
      return next;
    });
  };

  const handleOpenClassroom = (classroom: ClassroomData) => {
    const existingSaved = savedClassrooms.find((c) => c.id === classroom.id);
    const chosen = existingSaved ?? classroom;
    setSavedClassrooms((list) => upsertSavedClassroom(list, chosen));
    setActiveClassroom(chosen);
    setApiError(null);
    setStepError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateCustomClassroom = async (request: ClassroomRequest) => {
    setIsGenerating(true);
    setApiError(null);
    try {
      const response = await fetch('/api/classroom/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not create classroom.');
      }
      const generated = data.classroom as ClassroomData;
      setSavedClassrooms((list) => upsertSavedClassroom(list, generated));
      setActiveClassroom(generated);
      setStepError(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : 'Unable to reach the classroom generator.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectStep = async (stepIndex: number) => {
    if (!activeClassroom || stepIndex === activeClassroom.welcome.activeStepIndex) return;
    setStepError(null);

    if (activeClassroom.stepBundles?.[stepIndex]) {
      updateClassroomState((prev) => switchClassroomStep(prev, stepIndex));
      return;
    }

    setIsSwitchingStep(true);
    try {
      const response = await fetch('/api/classroom/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: activeClassroom.topic,
          learningStyle: activeClassroom.learningStyle,
          startingLevel: activeClassroom.startingLevel,
          savedNotes: activeClassroom.studyToolkit.notepadSummary,
          activeStepIndex: stepIndex,
          existingRoadmap: activeClassroom.welcome.roadmap,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not load that roadmap step.');
      }
      const nextStepData = data.classroom as ClassroomData;
      updateClassroomState((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        welcome: {
          ...prev.welcome,
          activeStepIndex: stepIndex,
        },
        coreLesson: nextStepData.coreLesson,
        visualLab: nextStepData.visualLab,
        challenge: nextStepData.challenge,
        stepBundles: {
          ...(prev.stepBundles ?? {}),
          [prev.welcome.activeStepIndex]: {
            coreLesson: prev.coreLesson,
            visualLab: prev.visualLab,
            challenge: prev.challenge,
          },
          [stepIndex]: {
            coreLesson: nextStepData.coreLesson,
            visualLab: nextStepData.visualLab,
            challenge: nextStepData.challenge,
          },
        },
      }));
    } catch (err) {
      setStepError(
        err instanceof Error ? err.message : 'Could not load that roadmap step.'
      );
    } finally {
      setIsSwitchingStep(false);
    }
  };

  const handleDeleteSavedClassroom = (id: string) => {
    setSavedClassrooms((list) => list.filter((item) => item.id !== id));
  };

  const handleGoHome = () => {
    setActiveClassroom(null);
    setApiError(null);
    setStepError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopBarPrimaryAction = () => {
    if (activeClassroom) {
      setDraftRequest(DEFAULT_DRAFT);
      setSetupKey((k) => k + 1);
      setActiveClassroom(null);
      setApiError(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      composerFormRef.current?.requestSubmit();
    }
  };

  const handleResumeWithNotes = (formattedNotes: string) => {
    if (!activeClassroom) return;
    setDraftRequest({
      topic: activeClassroom.topic,
      learningStyle: activeClassroom.learningStyle,
      startingLevel: activeClassroom.startingLevel,
      savedNotes: formattedNotes,
    });
    setSetupKey((k) => k + 1);
    setActiveClassroom(null);
    setApiError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchNextIdea = (idea: NextLessonIdea) => {
    if (!activeClassroom) return;
    if (typeof idea.targetStepIndex === 'number') {
      handleSelectStep(idea.targetStepIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const notes = buildSessionResumeNotes(activeClassroom);
    setDraftRequest({
      topic: idea.title,
      learningStyle: activeClassroom.learningStyle,
      startingLevel: activeClassroom.startingLevel,
      savedNotes: notes,
    });
    setSetupKey((k) => k + 1);
    setActiveClassroom(null);
    setApiError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      <TopBar
        mode={activeClassroom ? 'classroom' : 'setup'}
        onGoHome={handleGoHome}
        onPrimaryAction={handleTopBarPrimaryAction}
      />

      <main className="flex-1 min-w-0">
        {activeClassroom ? (
          <ClassroomDashboard
            classroom={activeClassroom}
            isSwitchingStep={isSwitchingStep}
            stepError={stepError}
            onBackToSetup={handleGoHome}
            onSelectStep={handleSelectStep}
            onSaveMediaUrl={(kind, id, url) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                mediaShelf: {
                  ...prev.mediaShelf,
                  youtubeQueries:
                    kind === 'youtube'
                      ? prev.mediaShelf.youtubeQueries.map((q) =>
                          q.id === id ? { ...q, savedUrl: url } : q
                        )
                      : prev.mediaShelf.youtubeQueries,
                  readingTopics:
                    kind === 'reading'
                      ? prev.mediaShelf.readingTopics.map((r) =>
                          r.id === id ? { ...r, savedUrl: url } : r
                        )
                      : prev.mediaShelf.readingTopics,
                },
              }));
            }}
            onAddCustomLink={(label, url) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                mediaShelf: {
                  ...prev.mediaShelf,
                  customLinks: [
                    ...prev.mediaShelf.customLinks,
                    { id: `custom-${Date.now()}`, label, url },
                  ],
                },
              }));
            }}
            onRemoveCustomLink={(id) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                mediaShelf: {
                  ...prev.mediaShelf,
                  customLinks: prev.mediaShelf.customLinks.filter((c) => c.id !== id),
                },
              }));
            }}
            onTogglePin={(id) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                studyToolkit: {
                  ...prev.studyToolkit,
                  pinnedTakeaways: togglePinTakeaway(
                    prev.studyToolkit.pinnedTakeaways,
                    id
                  ),
                },
              }));
            }}
            onAddPin={(text) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                studyToolkit: {
                  ...prev.studyToolkit,
                  pinnedTakeaways: addPinnedTakeaway(
                    prev.studyToolkit.pinnedTakeaways,
                    text
                  ),
                },
              }));
            }}
            onAddHighlight={(text, sourceLabel) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                studyToolkit: {
                  ...prev.studyToolkit,
                  highlightedSentences: addHighlightedSentence(
                    prev.studyToolkit.highlightedSentences,
                    text,
                    sourceLabel
                  ),
                },
              }));
            }}
            onRemoveHighlight={(id) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                studyToolkit: {
                  ...prev.studyToolkit,
                  highlightedSentences: removeHighlightedSentence(
                    prev.studyToolkit.highlightedSentences,
                    id
                  ),
                },
              }));
            }}
            onChangeNotepad={(text) => {
              updateClassroomState((prev) => ({
                ...prev,
                updatedAt: new Date().toISOString(),
                studyToolkit: {
                  ...prev.studyToolkit,
                  notepadSummary: text,
                },
              }));
            }}
            onResumeWithNotes={handleResumeWithNotes}
            onLaunchNextIdea={handleLaunchNextIdea}
          />
        ) : (
          <SetupStudio
            key={setupKey}
            savedClassrooms={savedClassrooms}
            initialDraft={draftRequest}
            isGenerating={isGenerating}
            apiError={apiError}
            onSubmitGenerate={handleGenerateCustomClassroom}
            onSelectClassroom={handleOpenClassroom}
            onDeleteSavedClassroom={handleDeleteSavedClassroom}
            formRef={composerFormRef}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8 text-xs text-slate-500">
          <p className="font-display text-sm font-semibold text-slate-800">
            AuraWise
          </p>
          <p>
            Interactive Self-Learning Center · Visual lessons, hands-on challenges, and personal study notes.
          </p>
        </div>
      </footer>
    </div>
  );
}
