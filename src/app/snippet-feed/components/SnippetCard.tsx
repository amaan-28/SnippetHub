'use client';

import React, { useEffect, useRef, useState } from 'react';
import { type Snippet, LANGUAGE_COLORS } from '@/lib/snippetData';
import Badge from '@/components/ui/Badge';
import { ThumbsUp, Copy, Check, Flag, Clock } from 'lucide-react';
import { toast } from 'sonner';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import java from 'highlight.js/lib/languages/java';
import cpp from 'highlight.js/lib/languages/cpp';
import go from 'highlight.js/lib/languages/go';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import 'highlight.js/styles/github-dark.css';

// Register languages
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('python', python);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('java', java);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('go', go);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('sql', sql);

interface SnippetCardProps {
  snippet: Snippet;
  hasVoted: boolean;
  onVote: (id: string) => void;
  onFlag: (id: string) => void;
}

function timeAgo(isoString: string): string {
  const now = new Date('2026-04-25T09:42:40.904576Z');
  const then = new Date(isoString);
  const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function getLangAlias(language: string): string {
  const map: Record<string, string> = {
    javascript: 'javascript',
    typescript: 'typescript',
    python: 'python',
    html: 'html',
    css: 'css',
    java: 'java',
    'c++': 'cpp',
    go: 'go',
    rust: 'rust',
    sql: 'sql',
  };
  return map[language.toLowerCase()] ?? 'plaintext';
}

const AUTHOR_GRADIENTS = [
  'from-emerald-500 to-teal-400',
  'from-blue-500 to-cyan-400',
  'from-violet-500 to-purple-400',
  'from-amber-500 to-orange-400',
  'from-pink-500 to-rose-400',
  'from-cyan-500 to-sky-400',
  'from-red-500 to-orange-400',
];

export default function SnippetCard({ snippet, hasVoted, onVote, onFlag }: SnippetCardProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [voteHighlight, setVoteHighlight] = useState(false);
  const langConfig = LANGUAGE_COLORS[snippet.language];

  useEffect(() => {
    if (codeRef.current) {
      // Reset so highlight.js can re-process on code change
      codeRef.current.removeAttribute('data-highlighted');
      codeRef.current.className = `language-${getLangAlias(snippet.language)}`;
      codeRef.current.textContent = snippet.code;
      hljs.highlightElement(codeRef.current);
    }
  }, [snippet.code, snippet.language]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy — please copy manually');
    }
  };

  const handleVote = () => {
    if (hasVoted) {
      toast.info("You've already upvoted this snippet");
      return;
    }
    onVote(snippet.id);
    setVoteHighlight(true);
    setTimeout(() => setVoteHighlight(false), 700);
  };

  const authorInitial = snippet.author.charAt(0).toUpperCase();
  const gradientIndex = snippet.author.charCodeAt(0) % AUTHOR_GRADIENTS.length;

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border bg-[hsl(222,16%,8%)] transition-all duration-300 glow-card ${
        snippet.status === 'flagged' ?'border-amber-500/30' :'border-zinc-800/80 hover:border-zinc-700/80'
      }`}
    >
      {/* Top gradient accent line */}
      <div className={`h-px w-full rounded-t-2xl bg-gradient-to-r ${
        snippet.status === 'flagged' ?'from-transparent via-amber-500/50 to-transparent' :'from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'
      }`} />

      {/* Flagged indicator */}
      {snippet.status === 'flagged' && (
        <div className="flex items-center gap-1.5 border-b border-amber-500/15 bg-amber-500/5 px-4 py-2">
          <Flag size={11} className="text-amber-400" />
          <span className="text-xs font-medium text-amber-400">Flagged for review</span>
        </div>
      )}

      {/* Card header */}
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-lg ${AUTHOR_GRADIENTS[gradientIndex]}`}
          >
            {authorInitial}
          </div>
          <div className="min-w-0 pt-0.5">
            <h3 className="truncate text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors duration-200 leading-snug">
              {snippet.title}
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">{snippet.author}</p>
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

      {/* Code block */}
      <div className="mx-4 mb-3 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
        {/* Code toolbar */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors cursor-default" />
            <span className="h-3 w-3 rounded-full bg-amber-500/70 hover:bg-amber-500 transition-colors cursor-default" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/70 hover:bg-emerald-500 transition-colors cursor-default" />
          </div>
          <span className="text-xs font-mono text-zinc-600 tracking-wide">{snippet.language.toLowerCase()}</span>
        </div>
        {/* Scrollable code */}
        <div className="max-h-52 overflow-auto scrollbar-thin">
          <pre className="!m-0 !rounded-none !bg-transparent">
            <code ref={codeRef} className={`language-${getLangAlias(snippet.language)}`}>
              {snippet.code}
            </code>
          </pre>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-between border-t border-zinc-800/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-xs text-zinc-600">
          <Clock size={11} />
          <span>{timeAgo(snippet.createdAt)}</span>
        </div>

        <div className="flex items-center gap-1">
          {/* Flag button */}
          <button
            onClick={() => onFlag(snippet.id)}
            title={snippet.status === 'flagged' ? 'Unflag snippet' : 'Flag snippet for review'}
            className={`rounded-lg p-1.5 text-xs transition-all duration-150 hover:scale-105 active:scale-95 ${
              snippet.status === 'flagged' ?'text-amber-400 hover:bg-amber-500/10' :'text-zinc-600 hover:bg-zinc-800 hover:text-amber-400'
            }`}
          >
            <Flag size={13} />
          </button>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            title="Copy code to clipboard"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-all duration-150 hover:bg-zinc-800 hover:text-zinc-100 active:scale-95"
          >
            {copied ? (
              <Check size={13} className="text-emerald-400" />
            ) : (
              <Copy size={13} />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {/* Upvote button */}
          <button
            onClick={handleVote}
            title={hasVoted ? 'Already upvoted' : 'Upvote this snippet'}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
              hasVoted
                ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25 cursor-default shadow-sm shadow-emerald-500/10'
                : 'bg-zinc-800/80 text-zinc-400 hover:bg-emerald-500/12 hover:text-emerald-400 hover:ring-1 hover:ring-emerald-500/20'
            } ${voteHighlight ? 'animate-pulse-highlight' : ''}`}
          >
            <ThumbsUp size={13} className={`transition-transform duration-200 ${hasVoted ? 'fill-emerald-400 scale-110' : 'group-hover:scale-110'}`} />
            <span className="tabular-nums">{snippet.votes}</span>
          </button>
        </div>
      </div>
    </article>
  );
}