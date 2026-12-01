import React from 'react';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import type { ClassroomData } from '../types/classroom';

interface SectionWelcomeMapProps {
  classroom: ClassroomData;
  isSwitchingStep: boolean;
  onSelectStep: (stepIndex: number) => void;
}

export const SectionWelcomeMap: React.FC<SectionWelcomeMapProps> = ({
  classroom,
  isSwitchingStep,
  onSelectStep,
}) => {
  const { welcome } = classroom;

  return (
    <section
      id="section-welcome"
      aria-labelledby="heading-welcome"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono text-sky-700">01</span>
            <span aria-hidden="true">·</span>
            <span>Classroom Welcome & Topic Map</span>
            <span aria-hidden="true">·</span>
            <span>{classroom.startingLevel}</span>
            <span aria-hidden="true">·</span>
            <span>{classroom.learningStyle}</span>
          </div>

          <h1
            id="heading-welcome"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]"
          >
            {classroom.topic}
          </h1>

          <p className="text-base leading-relaxed text-slate-700 max-w-prose">
            {welcome.greeting}
          </p>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-700">
              Where We Left Off / Session Notes Recap
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {welcome.savedNotesRecap}
            </p>
          </div>
        </div>

        {classroom.coverImage && (
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[4/3]">
              <img
                src={classroom.coverImage}
                alt={`Illustration for ${classroom.topic}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>

      {/* Topic Roadmap (3 to 5 Steps) */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Your Learning Roadmap
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {isSwitchingStep ? (
              <span className="inline-flex items-center gap-1.5 text-sky-700 font-medium">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Loading step lesson...
              </span>
            ) : (
              `Step ${welcome.activeStepIndex + 1} of ${welcome.roadmap.length} active · Click any step to explore`
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {welcome.roadmap.map((step, index) => {
            const isActive = index === welcome.activeStepIndex;
            const isCompleted = index < welcome.activeStepIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                disabled={isSwitchingStep}
                onClick={() => onSelectStep(index)}
                aria-current={isActive ? 'step' : undefined}
                className={`text-left rounded-lg border p-4 transition-colors flex flex-col justify-between space-y-3 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                  isActive
                    ? 'border-sky-700 bg-sky-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isActive ? 'text-sky-800' : 'text-slate-500'
                      }`}
                    >
                      Step {step.stepNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 tabular-nums">
                      {isCompleted && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      )}
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>{step.estimatedMinutes} min</span>
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">
                    {step.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {step.summary}
                  </p>
                </div>

                <span
                  className={`text-xs font-medium ${
                    isActive ? 'text-sky-800' : 'text-slate-500'
                  }`}
                >
                  {isActive ? 'Currently Studying' : 'Open This Step'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
