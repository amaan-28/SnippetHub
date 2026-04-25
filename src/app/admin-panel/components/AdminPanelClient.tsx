'use client';

import React, { useState, useMemo } from 'react';
import { INITIAL_SNIPPETS, type Snippet, type SnippetStatus } from '@/lib/snippetData';
import { Toaster } from 'sonner';
import AdminStats from './AdminStats';
import AdminTable from './AdminTable';
import AdminLanguageChart from './AdminLanguageChart';
import { ShieldCheck } from 'lucide-react';

export default function AdminPanelClient() {
  // Backend integration point: replace with API fetch from /api/admin/snippets
  const [snippets, setSnippets] = useState<Snippet[]>(INITIAL_SNIPPETS);
  const [activeTab, setActiveTab] = useState<'all' | 'flagged' | 'removed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpdateStatus = (id: string, status: SnippetStatus) => {
    setSnippets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  const handleDelete = (id: string) => {
    setSnippets((prev) => prev.filter((s) => s.id !== id));
  };

  const filtered = useMemo(() => {
    let result = snippets;
    if (activeTab === 'flagged') result = result.filter((s) => s.status === 'flagged');
    else if (activeTab === 'removed') result = result.filter((s) => s.status === 'removed');
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) => s.title.toLowerCase().includes(q) || s.author.toLowerCase().includes(q)
      );
    }
    return result;
  }, [snippets, activeTab, searchQuery]);

  const tabs: { key: 'all' | 'flagged' | 'removed'; label: string; count: number; color: string }[] = [
    { key: 'all', label: 'All Snippets', count: snippets.length, color: 'text-zinc-300' },
    { key: 'flagged', label: 'Flagged', count: snippets.filter((s) => s.status === 'flagged').length, color: 'text-amber-400' },
    { key: 'removed', label: 'Removed', count: snippets.filter((s) => s.status === 'removed').length, color: 'text-red-400' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="bottom-right" theme="dark" richColors />

      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-amber-500/10 p-1.5">
            <ShieldCheck size={18} className="text-amber-400" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
            Admin Panel
          </h1>
        </div>
        <p className="text-sm text-zinc-500 pl-9">
          Moderate community snippets — flag, remove, and restore content
        </p>
      </div>

      {/* Stats + Chart row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminStats snippets={snippets} />
        </div>
        <div>
          <AdminLanguageChart snippets={snippets} />
        </div>
      </div>

      {/* Filter tabs + search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-1 gap-1">
          {tabs.map((tab) => (
            <button
              key={`admin-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                activeTab === tab.key
                  ? 'bg-zinc-700 text-zinc-100' :'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.label}
              <span className={`rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                activeTab === tab.key ? 'bg-zinc-600 text-zinc-200' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full sm:w-64 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-colors"
        />
      </div>

      {/* Table */}
      <AdminTable
        snippets={filtered}
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDelete}
      />
    </div>
  );
}