import React, { useState } from 'react';
import { BookmarkPlus, Check, HelpCircle } from 'lucide-react';
import type { CoreLessonData } from '../types/classroom';

interface SectionCoreLessonProps {
  coreLesson: CoreLessonData;
  onHighlightSentence: (sentence: string, sourceLabel: string) => void;
}

export const SectionCoreLesson: React.FC<SectionCoreLessonProps> = ({
  coreLesson,
  onHighlightSentence,
}) => {
  const [highlightedIds, setHighlightedIds] = useState<Record<string, boolean>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});

  const handleSaveHighlight = (id: string, text: string, sourceLabel: string) => {
    onHighlightSentence(text, sourceLabel);
    setHighlightedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="section-lesson"
      aria-labelledby="heading-lesson"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="space-y-3 border-b border-slate-100 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="font-mono text-sky-700">02</span>
          <span aria-hidden="true">·</span>
          <span>Core Lesson</span>
          <span aria-hidden="true">·</span>
          <span>{coreLesson.styleLabel}</span>
        </div>

        <h2
          id="heading-lesson"
          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]"
        >
          {coreLesson.stepTitle}
        </h2>

        <p className="text-base leading-relaxed text-slate-700 max-w-prose">
          {coreLesson.openingHook}
        </p>
      </div>

      {/* Lesson Blocks */}
      <div className="space-y-6">
        {coreLesson.blocks.map((block, index) => {
          const highlightKey = `block-${index}`;
          const isSaved = Boolean(highlightedIds[highlightKey]);
          const isQuestionOpen = Boolean(revealedQuestions[index]);

          return (
            <article
              key={block.heading}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-5 sm:p-6 space-y-4"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {block.heading}
              </h3>

              <p className="text-base leading-relaxed text-slate-700 max-w-prose">
                {block.narrative}
              </p>

              <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-amber-800">
                    Real-World Example
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {block.keyExample}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSaveHighlight(
                      highlightKey,
                      block.keyExample,
                      `Core Lesson · ${block.heading}`
                    )
                  }
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSaved
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Highlighted</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Highlight to Toolkit</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedQuestions((prev) => ({
                      ...prev,
                      [index]: !prev[index],
                    }))
                  }
                  aria-expanded={isQuestionOpen}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isQuestionOpen ? 'Hide pause & think question' : 'Pause & think question'}
                  </span>
                </button>
                {isQuestionOpen && (
                  <p className="mt-2 text-sm font-medium text-slate-800 bg-sky-50/70 border border-sky-200 rounded-lg px-4 py-3">
                    {block.quickCheckQuestion}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p className="text-sm font-medium text-slate-600 pt-2 border-t border-slate-100">
        {coreLesson.takeawayBridge}
      </p>
    </section>
  );
};
