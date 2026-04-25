'use client';

import React, { useState } from 'react';
import { type Snippet, type SnippetStatus, LANGUAGE_COLORS } from '@/lib/snippetData';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { toast } from 'sonner';
import {
  Flag,
  Trash2,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ThumbsUp,
  AlertTriangle,
} from 'lucide-react';

interface AdminTableProps {
  snippets: Snippet[];
  onUpdateStatus: (id: string, status: SnippetStatus) => void;
  onDelete: (id: string) => void;
}

type SortField = 'title' | 'author' | 'votes' | 'createdAt';
type SortDir = 'asc' | 'desc';

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AdminTable({ snippets, onUpdateStatus, onDelete }: AdminTableProps) {
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [deleteTarget, setDeleteTarget] = useState<Snippet | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const sorted = [...snippets].sort((a, b) => {
    let cmp = 0;
    if (sortField === 'title') cmp = a.title.localeCompare(b.title);
    else if (sortField === 'author') cmp = a.author.localeCompare(b.author);
    else if (sortField === 'votes') cmp = a.votes - b.votes;
    else cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedIds.size === snippets.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(snippets.map((s) => s.id)));
    }
  };

  const handleBulkRemove = () => {
    selectedIds.forEach((id) => onUpdateStatus(id, 'removed'));
    toast.success(`${selectedIds.size} snippet${selectedIds.size > 1 ? 's' : ''} removed`);
    setSelectedIds(new Set());
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    onDelete(deleteTarget.id);
    toast.success('Snippet permanently deleted');
    setDeleteTarget(null);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={12} className="text-zinc-700" />;
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="text-emerald-400" />
      : <ChevronDown size={12} className="text-emerald-400" />;
  };

  const statusBadge = (status: SnippetStatus) => {
    if (status === 'active') return <Badge variant="emerald">Active</Badge>;
    if (status === 'flagged') return <Badge variant="amber">Flagged</Badge>;
    return <Badge variant="red">Removed</Badge>;
  };

  return (
    <>
      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-2.5 animate-slide-up">
          <span className="text-sm font-medium text-amber-400">
            {selectedIds.size} snippet{selectedIds.size > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedIds(new Set())}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-colors"
            >
              Deselect
            </button>
            <button
              onClick={handleBulkRemove}
              className="flex items-center gap-1.5 rounded-md bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors"
            >
              <Trash2 size={12} />
              Remove Selected
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        {snippets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 rounded-xl bg-zinc-800/50 p-4">
              <Flag size={28} className="text-zinc-600" />
            </div>
            <p className="text-sm font-medium text-zinc-500">No snippets in this view</p>
            <p className="mt-1 text-xs text-zinc-600">
              All snippets have been moderated or none match your filter
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === snippets.length && snippets.length > 0}
                      onChange={selectAll}
                      className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-900 accent-emerald-500"
                      aria-label="Select all"
                    />
                  </th>
                  {[
                    { label: 'Title', field: 'title' as SortField },
                    { label: 'Author', field: 'author' as SortField },
                    { label: 'Language', field: null },
                    { label: 'Votes', field: 'votes' as SortField },
                    { label: 'Submitted', field: 'createdAt' as SortField },
                    { label: 'Status', field: null },
                    { label: 'Actions', field: null },
                  ].map((col) => (
                    <th
                      key={`th-${col.label}`}
                      className={`px-4 py-3 text-left text-xs font-medium tracking-wide text-zinc-500 uppercase whitespace-nowrap ${
                        col.field ? 'cursor-pointer hover:text-zinc-300 select-none' : ''
                      }`}
                      onClick={col.field ? () => handleSort(col.field!) : undefined}
                    >
                      <span className="flex items-center gap-1">
                        {col.label}
                        {col.field && <SortIcon field={col.field} />}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {sorted.map((snippet, i) => {
                  const langConfig = LANGUAGE_COLORS[snippet.language];
                  const isSelected = selectedIds.has(snippet.id);
                  return (
                    <tr
                      key={snippet.id}
                      className={`group transition-colors duration-100 ${
                        isSelected
                          ? 'bg-emerald-500/5'
                          : i % 2 === 0
                          ? 'bg-zinc-900 hover:bg-zinc-800/60' :'bg-zinc-900/50 hover:bg-zinc-800/60'
                      } ${snippet.status === 'flagged' ? 'border-l-2 border-l-amber-500/50' : ''}`}
                    >
                      {/* Checkbox */}
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(snippet.id)}
                          className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-900 accent-emerald-500"
                          aria-label={`Select ${snippet.title}`}
                        />
                      </td>

                      {/* Title */}
                      <td className="px-4 py-3 max-w-[200px]">
                        <div className="flex items-center gap-2">
                          {snippet.status === 'flagged' && (
                            <AlertTriangle size={12} className="shrink-0 text-amber-400" />
                          )}
                          <span className="truncate font-medium text-zinc-200" title={snippet.title}>
                            {snippet.title}
                          </span>
                        </div>
                        {snippet.flagReason && (
                          <p className="mt-0.5 truncate text-xs text-zinc-600" title={snippet.flagReason}>
                            {snippet.flagReason}
                          </p>
                        )}
                      </td>

                      {/* Author */}
                      <td className="px-4 py-3 whitespace-nowrap text-zinc-400">
                        {snippet.author}
                      </td>

                      {/* Language */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={langConfig.variant}>
                          <span
                            className="inline-block h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: langConfig.dot }}
                          />
                          {snippet.language}
                        </Badge>
                      </td>

                      {/* Votes */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="flex items-center gap-1 text-zinc-400 tabular-nums">
                          <ThumbsUp size={12} className="text-zinc-600" />
                          {snippet.votes}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3 whitespace-nowrap text-zinc-500 text-xs">
                        {formatDate(snippet.createdAt)}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        {statusBadge(snippet.status)}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                          {/* Flag / unflag */}
                          {snippet.status !== 'removed' && (
                            <button
                              onClick={() =>
                                onUpdateStatus(
                                  snippet.id,
                                  snippet.status === 'flagged' ? 'active' : 'flagged'
                                )
                              }
                              title={snippet.status === 'flagged' ? 'Unflag snippet' : 'Flag for review'}
                              className={`rounded-md p-1.5 transition-all duration-150 hover:scale-105 active:scale-95 ${
                                snippet.status === 'flagged' ?'text-amber-400 hover:bg-amber-500/10' :'text-zinc-600 hover:bg-zinc-800 hover:text-amber-400'
                              }`}
                            >
                              <Flag size={14} />
                            </button>
                          )}

                          {/* Remove / restore */}
                          {snippet.status === 'removed' ? (
                            <button
                              onClick={() => {
                                onUpdateStatus(snippet.id, 'active');
                                toast.success('Snippet restored');
                              }}
                              title="Restore snippet"
                              className="rounded-md p-1.5 text-zinc-600 hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-150 hover:scale-105 active:scale-95"
                            >
                              <RotateCcw size={14} />
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                onUpdateStatus(snippet.id, 'removed');
                                toast.success('Snippet removed from feed');
                              }}
                              title="Remove from feed"
                              className="rounded-md p-1.5 text-zinc-600 hover:bg-red-500/10 hover:text-red-400 transition-all duration-150 hover:scale-105 active:scale-95"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}

                          {/* Permanent delete */}
                          <button
                            onClick={() => setDeleteTarget(snippet)}
                            title="Permanently delete — cannot be undone"
                            className="rounded-md p-1.5 text-zinc-700 hover:bg-red-500/10 hover:text-red-500 transition-all duration-150 hover:scale-105 active:scale-95"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                              <path d="M10 11v6M14 11v6" />
                              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Table footer */}
        {snippets.length > 0 && (
          <div className="border-t border-zinc-800 px-4 py-3">
            <p className="text-xs text-zinc-600">
              Showing {sorted.length} of {snippets.length} snippet{snippets.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      <Modal
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Permanently Delete Snippet"
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle size={15} className="mt-0.5 shrink-0 text-red-400" />
              <div>
                <p className="text-sm font-medium text-red-300">This action cannot be undone</p>
                <p className="mt-0.5 text-xs text-red-400/70">
                  The snippet will be permanently removed from the database and cannot be recovered.
                </p>
              </div>
            </div>
          </div>

          {deleteTarget && (
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3">
              <p className="text-xs text-zinc-500">Snippet to delete:</p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{deleteTarget.title}</p>
              <p className="text-xs text-zinc-500">by {deleteTarget.author}</p>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button
              onClick={() => setDeleteTarget(null)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="flex items-center gap-1.5 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500 hover:text-white transition-all duration-150 active:scale-95"
            >
              <Trash2 size={14} />
              Delete Permanently
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}