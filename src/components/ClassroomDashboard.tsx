import React from 'react';
import { ArrowLeft, BookMarked } from 'lucide-react';
import type { ClassroomData, NextLessonIdea } from '../types/classroom';
import { SectionWelcomeMap } from './SectionWelcomeMap';
import { SectionCoreLesson } from './SectionCoreLesson';
import { SectionVisualLab } from './SectionVisualLab';
import { SectionMediaShelf } from './SectionMediaShelf';
import { SectionChallenge } from './SectionChallenge';
import { SectionStudyToolkit } from './SectionStudyToolkit';

interface ClassroomDashboardProps {
  classroom: ClassroomData;
  isSwitchingStep: boolean;
  stepError: string | null;
  onBackToSetup: () => void;
  onSelectStep: (stepIndex: number) => void;
  onSaveMediaUrl: (kind: 'youtube' | 'reading', id: string, url: string) => void;
  onAddCustomLink: (label: string, url: string) => void;
  onRemoveCustomLink: (id: string) => void;
  onTogglePin: (id: string) => void;
  onAddPin: (text: string) => void;
  onAddHighlight: (text: string, sourceLabel: string) => void;
  onRemoveHighlight: (id: string) => void;
  onChangeNotepad: (text: string) => void;
  onResumeWithNotes: (formattedNotes: string) => void;
  onLaunchNextIdea: (idea: NextLessonIdea) => void;
}

export const ClassroomDashboard: React.FC<ClassroomDashboardProps> = ({
  classroom,
  isSwitchingStep,
  stepError,
  onBackToSetup,
  onSelectStep,
  onSaveMediaUrl,
  onAddCustomLink,
  onRemoveCustomLink,
  onTogglePin,
  onAddPin,
  onAddHighlight,
  onRemoveHighlight,
  onChangeNotepad,
  onResumeWithNotes,
  onLaunchNextIdea,
}) => {
  const coreLessonSummary = `${classroom.coreLesson.stepTitle}: ${classroom.coreLesson.blocks
    .map((b) => b.heading)
    .join('; ')}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Workspace Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onBackToSetup}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Classrooms & Setup</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="tabular-nums">
            Step {classroom.welcome.activeStepIndex + 1} of {classroom.welcome.roadmap.length}
          </span>
          <span aria-hidden="true">·</span>
          <a
            href="#section-toolkit"
            className="inline-flex items-center gap-1.5 font-medium text-sky-700 hover:underline whitespace-nowrap shrink-0"
          >
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Jump to Study Toolkit</span>
          </a>
        </div>
      </div>

      {stepError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {stepError}
        </div>
      )}

      {/* 1. Classroom Welcome & Topic Map */}
      <SectionWelcomeMap
        classroom={classroom}
        isSwitchingStep={isSwitchingStep}
        onSelectStep={onSelectStep}
      />

      {/* 2. Core Lesson */}
      <SectionCoreLesson
        coreLesson={classroom.coreLesson}
        onHighlightSentence={onAddHighlight}
      />

      {/* 3. Visual Learning Lab */}
      <SectionVisualLab
        key={`${classroom.id}-${classroom.welcome.activeStepIndex}`}
        visualLab={classroom.visualLab}
      />

      {/* 4. Supplemental Media Shelf */}
      <SectionMediaShelf
        mediaShelf={classroom.mediaShelf}
        onSaveItemUrl={onSaveMediaUrl}
        onAddCustomLink={onAddCustomLink}
        onRemoveCustomLink={onRemoveCustomLink}
      />

      {/* 5. Interactive Challenge */}
      <SectionChallenge
        key={`challenge-${classroom.id}-${classroom.welcome.activeStepIndex}`}
        topic={classroom.topic}
        startingLevel={classroom.startingLevel}
        learningStyle={classroom.learningStyle}
        coreLessonSummary={coreLessonSummary}
        challenge={classroom.challenge}
      />

      {/* 6. Study Toolkit */}
      <SectionStudyToolkit
        classroom={classroom}
        onTogglePin={onTogglePin}
        onAddPin={onAddPin}
        onAddHighlight={onAddHighlight}
        onRemoveHighlight={onRemoveHighlight}
        onChangeNotepad={onChangeNotepad}
        onResumeWithNotes={onResumeWithNotes}
        onLaunchNextIdea={onLaunchNextIdea}
      />
    </div>
  );
};
