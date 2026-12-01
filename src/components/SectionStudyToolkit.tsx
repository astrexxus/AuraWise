import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Highlighter,
  Pin,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { ClassroomData, NextLessonIdea } from '../types/classroom';
import { buildSessionResumeNotes } from '../utils/classroomLogic';

interface SectionStudyToolkitProps {
  classroom: ClassroomData;
  onTogglePin: (id: string) => void;
  onAddPin: (text: string) => void;
  onAddHighlight: (text: string, sourceLabel: string) => void;
  onRemoveHighlight: (id: string) => void;
  onChangeNotepad: (text: string) => void;
  onResumeWithNotes: (formattedNotes: string) => void;
  onLaunchNextIdea: (idea: NextLessonIdea) => void;
}

export const SectionStudyToolkit: React.FC<SectionStudyToolkitProps> = ({
  classroom,
  onTogglePin,
  onAddPin,
  onAddHighlight,
  onRemoveHighlight,
  onChangeNotepad,
  onResumeWithNotes,
  onLaunchNextIdea,
}) => {
  const { studyToolkit } = classroom;
  const [newPinText, setNewPinText] = useState('');
  const [newHighlightText, setNewHighlightText] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleAddPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPinText.trim()) return;
    onAddPin(newPinText);
    setNewPinText('');
  };

  const handleAddHighlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHighlightText.trim()) return;
    onAddHighlight(newHighlightText, 'Personal Highlight');
    setNewHighlightText('');
  };

  const handleCopyForNextVisit = async () => {
    const formatted = buildSessionResumeNotes(classroom);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  return (
    <section
      id="section-toolkit"
      aria-labelledby="heading-toolkit"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="font-mono text-sky-700">06</span>
          <span aria-hidden="true">·</span>
          <span>Study Toolkit</span>
          <span aria-hidden="true">·</span>
          <span>Pin, Highlight & Notepad</span>
        </div>
        <h2
          id="heading-toolkit"
          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]"
        >
          Your Study Toolkit & Session Notepad
        </h2>
        <p className="text-sm text-slate-600 max-w-prose">
          Everything you pin, highlight, or jot down stays saved automatically—and you can copy or
          carry your session summary right into your next visit.
        </p>
      </div>

      {/* Pinned Takeaways & Highlighted Sentences */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* 3 Pinned Takeaways */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Pin className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>Pinned Takeaways</span>
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {studyToolkit.pinnedTakeaways.filter((t) => t.isPinned).length} pinned
            </span>
          </div>

          <ul className="space-y-2.5">
            {studyToolkit.pinnedTakeaways.map((item) => (
              <li
                key={item.id}
                className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 text-sm transition-colors ${
                  item.isPinned
                    ? 'border-sky-200 bg-sky-50/50 text-slate-900'
                    : 'border-slate-200 bg-slate-50/40 text-slate-500'
                }`}
              >
                <span className="leading-relaxed">{item.text}</span>
                <button
                  type="button"
                  onClick={() => onTogglePin(item.id)}
                  aria-pressed={item.isPinned}
                  aria-label={item.isPinned ? `Unpin takeaway: ${item.text}` : `Pin takeaway: ${item.text}`}
                  className={`rounded px-2 py-1 text-xs font-medium shrink-0 cursor-pointer ${
                    item.isPinned
                      ? 'bg-sky-700 text-white hover:bg-sky-800'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.isPinned ? 'Pinned' : 'Pin'}
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddPin} className="flex items-center gap-2">
            <input
              type="text"
              aria-label="Add custom takeaway"
              value={newPinText}
              onChange={(e) => setNewPinText(e.target.value)}
              placeholder="Pin your own takeaway..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-sky-700 hover:text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pin Idea</span>
            </button>
          </form>
        </div>

        {/* Highlighted Sentences */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Highlighter className="h-4 w-4 text-amber-700" aria-hidden="true" />
              <span>Highlighted Sentences</span>
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {studyToolkit.highlightedSentences.length} saved
            </span>
          </div>

          <ul className="space-y-2.5">
            {studyToolkit.highlightedSentences.map((hl) => (
              <li
                key={hl.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-3.5 text-sm text-slate-900"
              >
                <div className="space-y-1">
                  <p className="leading-relaxed">“{hl.text}”</p>
                  <p className="text-xs text-slate-500">{hl.sourceLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveHighlight(hl.id)}
                  aria-label={`Remove highlighted sentence: ${hl.text}`}
                  className="text-slate-400 hover:text-red-700 p-1 shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddHighlight} className="flex items-center gap-2">
            <input
              type="text"
              aria-label="Add sentence to highlight"
              value={newHighlightText}
              onChange={(e) => setNewHighlightText(e.target.value)}
              placeholder="Save a memorable sentence or quote..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-amber-700 hover:text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Highlight</span>
            </button>
          </form>
        </div>
      </div>

      {/* My Notepad Summary Block */}
      <div className="pt-6 border-t border-slate-100 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <label
              htmlFor="my-notepad-textarea"
              className="block text-sm font-semibold text-slate-900"
            >
              My Notepad
            </label>
            <p className="text-xs text-slate-500">
              Edit freely—copy or carry these notes into your next session anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyForNextVisit}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied Session Summary</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Session Summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onResumeWithNotes(buildSessionResumeNotes(classroom))}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Carry Notes to New Session</span>
            </button>
          </div>
        </div>

        <textarea
          id="my-notepad-textarea"
          rows={5}
          value={studyToolkit.notepadSummary}
          onChange={(e) => onChangeNotepad(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 p-4 font-mono text-xs sm:text-sm leading-relaxed text-slate-900 focus:border-sky-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700/20"
        />
      </div>

      {/* Next Lesson Ideas */}
      <div className="pt-6 border-t border-slate-100 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Next Lesson Ideas
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {studyToolkit.nextLessonIdeas.map((idea) => (
            <button
              key={idea.title}
              type="button"
              onClick={() => onLaunchNextIdea(idea)}
              className="text-left rounded-lg border border-slate-200 bg-slate-50/60 p-4 flex flex-col justify-between space-y-3 hover:border-sky-400 hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">{idea.title}</p>
                <p className="text-xs leading-relaxed text-slate-600">{idea.reason}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                <span>
                  {typeof idea.targetStepIndex === 'number'
                    ? 'Jump to Next Step'
                    : 'Explore This Topic'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
