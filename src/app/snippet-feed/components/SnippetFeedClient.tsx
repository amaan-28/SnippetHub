'use client';

import React, { useState, useMemo } from 'react';
import { INITIAL_SNIPPETS, LANGUAGES, type Snippet, type Language } from '@/lib/snippetData';
import { Toaster } from 'sonner';
import SubmitSnippetForm from './SubmitSnippetForm';
import SnippetCard from './SnippetCard';
import FeedFilters from './FeedFilters';
import FeedStats from './FeedStats';
import { PlusCircle, X, Braces } from 'lucide-react';

export default function SnippetFeedClient() {
  const [snippets, setSnippets] = useState<Snippet[]>(INITIAL_SNIPPETS);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | 'All'>('All');
  const [sortBy, setSortBy] = useState<'votes' | 'newest'>('votes');

  const handleVote = (id: string) => {
    if (votedIds.has(id)) return;
    setVotedIds((prev) => new Set(prev).add(id));
    setSnippets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, votes: s.votes + 1 } : s))
    );
  };

  const handleFlag = (id: string) => {
    setSnippets((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === 'flagged' ? 'active' : 'flagged' } : s
      )
    );
  };

  const handleAddSnippet = (snippet: Snippet) => {
    setSnippets((prev) => [snippet, ...prev]);
    setShowForm(false);
  };

  const filteredAndSorted = useMemo(() => {
    let result = snippets.filter((s) => s.status !== 'removed');
    if (selectedLanguage !== 'All') {
      result = result.filter((s) => s.language === selectedLanguage);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.author.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) =>
      sortBy === 'votes'
        ? b.votes - a.votes
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [snippets, selectedLanguage, searchQuery, sortBy]);

  return (
    <div className="space-y-6">
      <Toaster position="bottom-right" theme="dark" richColors />

      {/* Page header */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/60 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 px-6 py-6">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-blue-500/5 blur-2xl" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-500/25">
                <Braces size={14} className="text-emerald-400" />
              </div>
              <span className="text-xs font-medium text-emerald-400 tracking-wide uppercase">Community Feed</span>
            </div>
            <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">
              Code Snippets
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Community-curated snippets, sorted by upvotes
            </p>
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${
              showForm
                ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 ring-1 ring-zinc-700' :'bg-gradient-to-r from-emerald-500 to-emerald-400 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/35 hover:from-emerald-400 hover:to-emerald-300'
            }`}
          >
            {showForm ? (
              <X size={15} />
            ) : (
              <PlusCircle size={15} />
            )}
            {showForm ? 'Close Form' : 'Share Snippet'}
          </button>
        </div>
      </div>

      {/* Stats row */}
      <FeedStats snippets={snippets} />

      {/* Submit form (collapsible) */}
      {showForm && (
        <div className="animate-slide-up">
          <SubmitSnippetForm onAdd={handleAddSnippet} />
        </div>
      )}

      {/* Filters */}
      <FeedFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        sortBy={sortBy}
        onSortChange={setSortBy}
        languages={LANGUAGES}
        resultCount={filteredAndSorted.length}
      />

      {/* Snippet grid */}
      {filteredAndSorted.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 py-24 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800/60 ring-1 ring-zinc-700/50">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-500">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <p className="text-base font-semibold text-zinc-300">No snippets found</p>
          <p className="mt-1.5 text-sm text-zinc-600 max-w-xs">
            {searchQuery
              ? `No results for "${searchQuery}" — try a different search`
              : `No ${selectedLanguage !== 'All' ? selectedLanguage : ''} snippets yet`}
          </p>
          {!searchQuery && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-5 rounded-xl bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/20 ring-1 ring-emerald-500/20 transition-all duration-150"
            >
              Share the first snippet
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {filteredAndSorted.map((snippet) => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              hasVoted={votedIds.has(snippet.id)}
              onVote={handleVote}
              onFlag={handleFlag}
            />
          ))}
        </div>
      )}
    </div>
  );
}