import React, { useState } from 'react';
import { Eye, EyeOff, Lightbulb, Loader2, Send } from 'lucide-react';
import type { ChallengeFeedback, InteractiveChallengeData } from '../types/classroom';

interface SectionChallengeProps {
  topic: string;
  startingLevel: string;
  learningStyle: string;
  coreLessonSummary: string;
  challenge: InteractiveChallengeData;
}

export const SectionChallenge: React.FC<SectionChallengeProps> = ({
  topic,
  startingLevel,
  learningStyle,
  coreLessonSummary,
  challenge,
}) => {
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<ChallengeFeedback | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = answer.trim();
    if (!trimmed) {
      setError('Write your thoughts first before asking for coach feedback.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/classroom/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          startingLevel,
          learningStyle,
          challengeType: challenge.challengeType,
          challengeTitle: challenge.title,
          challengePrompt: challenge.prompt,
          coreLessonSummary,
          userAnswer: trimmed,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to get coach feedback right now.');
      }
      setFeedback(data.feedback);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to reach your learning coach right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="section-challenge"
      aria-labelledby="heading-challenge"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="font-mono text-sky-700">05</span>
          <span aria-hidden="true">·</span>
          <span>Interactive Challenge</span>
          <span aria-hidden="true">·</span>
          <span>{challenge.challengeType}</span>
        </div>
        <h2
          id="heading-challenge"
          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]"
        >
          {challenge.title}
        </h2>
        <p className="text-base leading-relaxed text-slate-700 max-w-prose">
          {challenge.prompt}
        </p>
      </div>

      {/* Hint & Sample Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          aria-expanded={showHint}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
        >
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showHint ? 'Hide starter hint' : 'Need a starter hint?'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowSample((v) => !v)}
          aria-expanded={showSample}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
        >
          {showSample ? (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide sample approach</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View sample approach</span>
            </>
          )}
        </button>
      </div>

      {showHint && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">
          <span className="font-semibold">Hint: </span>
          {challenge.starterHint}
        </div>
      )}

      {showSample && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 space-y-1">
          <p className="text-xs font-semibold text-slate-900">Sample Strong Response</p>
          <p className="leading-relaxed">{challenge.sampleStrongAnswer}</p>
        </div>
      )}

      {/* Learner Response Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="challenge-response-input"
            className="block text-sm font-semibold text-slate-900"
          >
            Your Response (explain in your own words)
          </label>
          <textarea
            id="challenge-response-input"
            rows={4}
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Try writing 2–4 plain sentences in your own words..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700/20"
          />
          {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            No grades, no multiple-choice traps—just thoughtful feedback from your coach.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Reviewing...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Get Coach Feedback</span>
              </>
            )}
          </button>
        </div>
      </form>

      {feedback && (
        <div
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-emerald-900">
              {feedback.verdictLabel}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-slate-800">{feedback.celebration}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
            <div className="rounded-lg border border-emerald-200/70 bg-white p-3.5 space-y-1">
              <p className="text-xs font-semibold text-emerald-800">What You Nailed</p>
              <p className="text-xs leading-relaxed text-slate-700">{feedback.strengthNote}</p>
            </div>
            <div className="rounded-lg border border-sky-200/70 bg-white p-3.5 space-y-1">
              <p className="text-xs font-semibold text-sky-800">Next Nudge</p>
              <p className="text-xs leading-relaxed text-slate-700">{feedback.nudgeOrInsight}</p>
            </div>
          </div>
          <p className="text-xs font-medium text-slate-700 pt-1">
            Bonus curiosity prompt: {feedback.bonusFollowUp}
          </p>
        </div>
      )}
    </section>
  );
};
