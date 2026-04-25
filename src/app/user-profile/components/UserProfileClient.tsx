'use client';

import React, { useState, useMemo } from 'react';
import { INITIAL_SNIPPETS, LANGUAGE_COLORS, type Snippet } from '@/lib/snippetData';
import Badge from '@/components/ui/Badge';
import { Toaster, toast } from 'sonner';
import {
  User,
  Code2,
  ThumbsUp,
  Settings,
  Clock,
  Copy,
  Check,
  Shield,
  Mail,
  Calendar,
  Hash,
  Eye,
  EyeOff,
  Save,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Demo user session (mirrors LoginForm demo credentials)
const DEMO_USER = {
  name: 'Dev User',
  email: 'dev@snippethub.dev',
  role: 'User' as const,
  joinedAt: '2026-01-15T00:00:00.000Z',
  avatarInitial: 'D',
  avatarColor: 'bg-blue-500',
};

// Snippets "submitted" by the demo user (author match)
const USER_SUBMITTED_AUTHORS = ['Lena Kowalski', 'Marcus Osei', 'Priya Nair'];

// Snippets the demo user "voted on" (first 4 by id)
const USER_VOTED_IDS = ['snip-001', 'snip-003', 'snip-005', 'snip-007'];

function timeAgo(isoString: string): string {
  const now = new Date('2026-04-25T09:57:17.000Z');
  const then = new Date(isoString);
  const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

interface MiniSnippetCardProps {
  snippet: Snippet;
  badge?: React.ReactNode;
}

function MiniSnippetCard({ snippet, badge }: MiniSnippetCardProps) {
  const [copied, setCopied] = useState(false);
  const langConfig = LANGUAGE_COLORS[snippet.language];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <article className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-200 hover:border-zinc-700 hover:shadow-lg hover:shadow-black/30">
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
            {snippet.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
            <Clock size={11} />
            <span>{timeAgo(snippet.createdAt)}</span>
            {badge}
          </div>
        </div>
        <Badge variant={langConfig.variant}>
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: langConfig.dot }}
          />
          {snippet.language}
        </Badge>
      </div>

      {/* Code preview */}
      <div className="mx-4 mb-3 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500/60" />
            <span className="h-2 w-2 rounded-full bg-amber-500/60" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/60" />
          </div>
          <span className="font-mono text-xs text-zinc-600">{snippet.language.toLowerCase()}</span>
        </div>
        <pre className="max-h-28 overflow-hidden px-4 py-3 text-xs text-zinc-400 font-mono leading-relaxed">
          <code>{snippet.code.slice(0, 200)}{snippet.code.length > 200 ? '...' : ''}</code>
        </pre>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
          <ThumbsUp size={11} />
          <span className="tabular-nums">{snippet.votes} votes</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-zinc-500 transition-all duration-150 hover:bg-zinc-800 hover:text-zinc-100 active:scale-95"
        >
          {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </article>
  );
}

type Tab = 'snippets' | 'votes' | 'settings';

export default function UserProfileClient() {
  const [activeTab, setActiveTab] = useState<Tab>('snippets');

  // Account settings state
  const [displayName, setDisplayName] = useState(DEMO_USER.name);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [notifications, setNotifications] = useState({
    upvotes: true,
    replies: false,
    digest: true,
  });

  const submittedSnippets = useMemo(
    () => INITIAL_SNIPPETS.filter((s) => USER_SUBMITTED_AUTHORS.includes(s.author) && s.status !== 'removed'),
    []
  );

  const votedSnippets = useMemo(
    () => INITIAL_SNIPPETS.filter((s) => USER_VOTED_IDS.includes(s.id)),
    []
  );

  const handleSaveProfile = async () => {
    if (!displayName.trim()) {
      toast.error('Display name cannot be empty');
      return;
    }
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    toast.success('Profile updated successfully');
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      toast.error('Please fill in both password fields');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setCurrentPassword('');
    setNewPassword('');
    toast.success('Password changed successfully');
  };

  const TABS: { id: Tab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: 'snippets', label: 'My Snippets', icon: Code2, count: submittedSnippets.length },
    { id: 'votes', label: 'Vote History', icon: ThumbsUp, count: votedSnippets.length },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="bottom-right" theme="dark" richColors />

      {/* Profile header */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white ${DEMO_USER.avatarColor}`}>
              {DEMO_USER.avatarInitial}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-zinc-100">{displayName}</h1>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <Mail size={11} />
                  {DEMO_USER.email}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={11} />
                  Joined {formatDate(DEMO_USER.joinedAt)}
                </span>
              </div>
            </div>
          </div>

          {/* Role badge + stats */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
              <Shield size={11} />
              {DEMO_USER.role}
            </span>
            <div className="flex gap-4 text-center">
              <div>
                <p className="text-lg font-semibold text-zinc-100 tabular-nums">{submittedSnippets.length}</p>
                <p className="text-xs text-zinc-500">Snippets</p>
              </div>
              <div className="w-px bg-zinc-800" />
              <div>
                <p className="text-lg font-semibold text-zinc-100 tabular-nums">{votedSnippets.length}</p>
                <p className="text-xs text-zinc-500">Upvoted</p>
              </div>
              <div className="w-px bg-zinc-800" />
              <div>
                <p className="text-lg font-semibold text-zinc-100 tabular-nums">
                  {submittedSnippets.reduce((acc, s) => acc + s.votes, 0)}
                </p>
                <p className="text-xs text-zinc-500">Total votes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
        {TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-zinc-700 text-zinc-100 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <TabIcon size={14} />
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`rounded-full px-1.5 py-0.5 text-xs tabular-nums ${
                  isActive ? 'bg-zinc-600 text-zinc-200' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === 'snippets' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-400">
              {submittedSnippets.length} snippet{submittedSnippets.length !== 1 ? 's' : ''} submitted
            </h2>
          </div>
          {submittedSnippets.length === 0 ? (
            <EmptyState icon={Code2} message="No snippets submitted yet" sub="Share your first code snippet with the community" />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {submittedSnippets.map((snippet) => (
                <MiniSnippetCard key={snippet.id} snippet={snippet} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'votes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-400">
              {votedSnippets.length} snippet{votedSnippets.length !== 1 ? 's' : ''} upvoted
            </h2>
          </div>
          {votedSnippets.length === 0 ? (
            <EmptyState icon={ThumbsUp} message="No votes yet" sub="Upvote snippets you find useful" />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {votedSnippets.map((snippet) => (
                <MiniSnippetCard
                  key={snippet.id}
                  snippet={snippet}
                  badge={
                    <span className="flex items-center gap-1 text-emerald-400">
                      <ThumbsUp size={10} className="fill-emerald-400" />
                      Upvoted
                    </span>
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Profile info */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <User size={15} className="text-zinc-400" />
              <h2 className="text-sm font-semibold text-zinc-100">Profile Information</h2>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Display name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Email address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={DEMO_USER.email}
                    readOnly
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-2.5 text-sm text-zinc-500 outline-none cursor-not-allowed"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-600">Read-only</span>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Account role</label>
                <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-2.5">
                  <Shield size={13} className="text-blue-400" />
                  <span className="text-sm text-zinc-400">{DEMO_USER.role}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition-all duration-150 hover:bg-emerald-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : (
                <Save size={14} />
              )}
              Save Changes
            </button>
          </section>

          {/* Password */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Hash size={15} className="text-zinc-400" />
              <h2 className="text-sm font-semibold text-zinc-100">Change Password</h2>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Current password</label>
                <div className="relative">
                  <input
                    type={showCurrentPw ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
                  >
                    {showCurrentPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">New password</label>
                <div className="relative">
                  <input
                    type={showNewPw ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
                  >
                    {showNewPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleChangePassword}
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-150 hover:bg-zinc-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Update Password
            </button>
          </section>

          {/* Notifications */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Mail size={15} className="text-zinc-400" />
              <h2 className="text-sm font-semibold text-zinc-100">Notifications</h2>
            </div>

            <div className="space-y-3">
              {[
                { key: 'upvotes' as const, label: 'Upvote alerts', sub: 'When someone upvotes your snippet' },
                { key: 'replies' as const, label: 'Reply notifications', sub: 'When someone replies to your snippet' },
                { key: 'digest' as const, label: 'Weekly digest', sub: 'Top snippets from the community' },
              ].map(({ key, label, sub }) => (
                <div key={key} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-zinc-200">{label}</p>
                    <p className="text-xs text-zinc-500">{sub}</p>
                  </div>
                  <button
                    onClick={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))}
                    className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${
                      notifications[key] ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                    aria-label={`Toggle ${label}`}
                  >
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
                        notifications[key] ? 'translate-x-4' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Danger zone */}
          <section className="rounded-xl border border-red-500/20 bg-zinc-900 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Shield size={15} className="text-red-400" />
              <h2 className="text-sm font-semibold text-zinc-100">Account Actions</h2>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => toast.info('Sign out functionality — connect to auth backend')}
                className="flex w-full items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-300 transition-all duration-150 hover:border-zinc-700 hover:bg-zinc-900 group"
              >
                <span className="flex items-center gap-2">
                  <LogOut size={14} className="text-zinc-500" />
                  Sign out of all devices
                </span>
                <ChevronRight size={14} className="text-zinc-600 group-hover:text-zinc-400 transition-colors" />
              </button>
              <button
                onClick={() => toast.error('Account deletion — connect to auth backend')}
                className="flex w-full items-center justify-between rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400 transition-all duration-150 hover:bg-red-500/10 group"
              >
                <span className="flex items-center gap-2">
                  <User size={14} />
                  Delete account
                </span>
                <ChevronRight size={14} className="text-red-500/50 group-hover:text-red-400 transition-colors" />
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

interface EmptyStateProps {
  icon: React.ElementType;
  message: string;
  sub: string;
}

function EmptyState({ icon: Icon, message, sub }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/50 py-16 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
        <Icon size={22} className="text-zinc-500" />
      </div>
      <p className="text-sm font-medium text-zinc-400">{message}</p>
      <p className="mt-1 text-xs text-zinc-600">{sub}</p>
    </div>
  );
}
