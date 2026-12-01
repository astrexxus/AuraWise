import React, { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, Link2, Plus, Trash2, Youtube } from 'lucide-react';
import type { MediaShelfData } from '../types/classroom';
import { buildSearchUrl, normalizeSavedUrl } from '../utils/classroomLogic';

interface SectionMediaShelfProps {
  mediaShelf: MediaShelfData;
  onSaveItemUrl: (kind: 'youtube' | 'reading', id: string, url: string) => void;
  onAddCustomLink: (label: string, url: string) => void;
  onRemoveCustomLink: (id: string) => void;
}

export const SectionMediaShelf: React.FC<SectionMediaShelfProps> = ({
  mediaShelf,
  onSaveItemUrl,
  onAddCustomLink,
  onRemoveCustomLink,
}) => {
  const [draftUrls, setDraftUrls] = useState<Record<string, string>>({});
  const [slotErrors, setSlotErrors] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [customLabel, setCustomLabel] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleSaveSlot = (kind: 'youtube' | 'reading', id: string) => {
    const raw = draftUrls[id] ?? '';
    const check = normalizeSavedUrl(raw);
    if (!check.valid) {
      setSlotErrors((prev) => ({ ...prev, [id]: check.error || 'Invalid URL' }));
      return;
    }
    setSlotErrors((prev) => ({ ...prev, [id]: '' }));
    onSaveItemUrl(kind, id, check.url);
    setDraftUrls((prev) => ({ ...prev, [id]: '' }));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const label = customLabel.trim() || 'Saved Resource';
    const check = normalizeSavedUrl(customUrl);
    if (!check.valid) {
      setCustomError(check.error || 'Please paste a valid web link.');
      return;
    }
    setCustomError(null);
    onAddCustomLink(label, check.url);
    setCustomLabel('');
    setCustomUrl('');
  };

  return (
    <section
      id="section-media"
      aria-labelledby="heading-media"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="font-mono text-sky-700">04</span>
          <span aria-hidden="true">·</span>
          <span>Supplemental Media Shelf</span>
        </div>
        <h2
          id="heading-media"
          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]"
        >
          Curated Search Ideas & Your Saved Study Shelf
        </h2>
        <p className="text-sm text-slate-600 max-w-prose">
          Instead of brittle dead links, use these exact search phrases to find high-quality videos
          and articles—then paste your favorite links below so your classroom remembers them.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Column 1: YouTube Video Queries */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Youtube className="h-4 w-4 text-red-700" aria-hidden="true" />
            <span>YouTube Video Searches</span>
          </div>

          <div className="space-y-4">
            {mediaShelf.youtubeQueries.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-slate-500">
                    Search Phrase
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    “{item.searchPhrase}”
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.whyItHelps}
                  </p>
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Focus on: </span>
                    {item.bestMomentToWatch}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.searchPhrase)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Phrase</span>
                      </>
                    )}
                  </button>
                  <a
                    href={buildSearchUrl('youtube', item.searchPhrase)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    <span>Search YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Blank Slot for User's Favorite Link */}
                <div className="pt-2 border-t border-slate-200/80 space-y-2">
                  {item.savedUrl ? (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs">
                      <a
                        href={item.savedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-emerald-900 hover:underline truncate"
                      >
                        <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.savedUrl}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onSaveItemUrl('youtube', item.id, '')}
                        aria-label={`Remove saved link for ${item.searchPhrase}`}
                        className="text-slate-500 hover:text-red-700 shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <label htmlFor={`slot-${item.id}`} className="sr-only">
                        Save your favorite video link for {item.searchPhrase}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id={`slot-${item.id}`}
                          type="url"
                          value={draftUrls[item.id] ?? ''}
                          onChange={(e) => {
                            setDraftUrls((prev) => ({ ...prev, [item.id]: e.target.value }));
                            if (slotErrors[item.id]) {
                              setSlotErrors((prev) => ({ ...prev, [item.id]: '' }));
                            }
                          }}
                          placeholder="Paste your favorite video URL to save..."
                          className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveSlot('youtube', item.id)}
                          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-sky-700 hover:text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Save Link
                        </button>
                      </div>
                      {slotErrors[item.id] && (
                        <p role="alert" className="text-xs text-red-700">
                          {slotErrors[item.id]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Articles & Research Blogs */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Article & Research Blog Topics</span>
          </div>

          <div className="space-y-4">
            {mediaShelf.readingTopics.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.topicTitle}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.whyItHelps}
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    Keywords: {item.searchKeywords}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.searchKeywords)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Keywords</span>
                      </>
                    )}
                  </button>
                  <a
                    href={buildSearchUrl('web', item.searchKeywords)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-sky-700 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-sky-800"
                  >
                    <span>Search Articles</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Blank Slot for User's Favorite Reading Link */}
                <div className="pt-2 border-t border-slate-200/80 space-y-2">
                  {item.savedUrl ? (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs">
                      <a
                        href={item.savedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-emerald-900 hover:underline truncate"
                      >
                        <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.savedUrl}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onSaveItemUrl('reading', item.id, '')}
                        aria-label={`Remove saved link for ${item.topicTitle}`}
                        className="text-slate-500 hover:text-red-700 shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <label htmlFor={`slot-${item.id}`} className="sr-only">
                        Save your favorite article link for {item.topicTitle}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id={`slot-${item.id}`}
                          type="url"
                          value={draftUrls[item.id] ?? ''}
                          onChange={(e) => {
                            setDraftUrls((prev) => ({ ...prev, [item.id]: e.target.value }));
                            if (slotErrors[item.id]) {
                              setSlotErrors((prev) => ({ ...prev, [item.id]: '' }));
                            }
                          }}
                          placeholder="Paste your favorite article URL to save..."
                          className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveSlot('reading', item.id)}
                          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-sky-700 hover:text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Save Link
                        </button>
                      </div>
                      {slotErrors[item.id] && (
                        <p role="alert" className="text-xs text-red-700">
                          {slotErrors[item.id]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extra Personal Bookmark Slot */}
      <div className="pt-6 border-t border-slate-100 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Your Personal Shelf Bookmarks
        </h3>

        {mediaShelf.customLinks.length > 0 && (
          <ul className="space-y-2">
            {mediaShelf.customLinks.map((link) => (
              <li
                key={link.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              >
                <div className="min-w-0 flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
                  <span className="font-medium text-slate-900 shrink-0">{link.label}:</span>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 hover:underline truncate"
                  >
                    {link.url}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveCustomLink(link.id)}
                  aria-label={`Delete bookmark ${link.label}`}
                  className="text-slate-400 hover:text-red-700 p-1 shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <form
          onSubmit={handleAddCustom}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <input
            type="text"
            aria-label="Bookmark title"
            value={customLabel}
            onChange={(e) => setCustomLabel(e.target.value)}
            placeholder="Label (e.g., Great TED-Ed Video)"
            className="sm:w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
          />
          <input
            type="url"
            aria-label="Bookmark URL"
            value={customUrl}
            onChange={(e) => {
              setCustomUrl(e.target.value);
              if (customError) setCustomError(null);
            }}
            placeholder="Paste any helpful URL (https://...)"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Shelf</span>
          </button>
        </form>
        {customError && (
          <p role="alert" className="text-xs text-red-700">
            {customError}
          </p>
        )}
      </div>
    </section>
  );
};
