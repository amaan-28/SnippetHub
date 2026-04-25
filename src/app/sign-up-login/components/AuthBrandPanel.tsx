import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { Code2, ThumbsUp, Users, Zap } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const STATS = [
  { label: 'Snippets shared', value: '2,841', icon: Code2 },
  { label: 'Total upvotes', value: '18,320', icon: ThumbsUp },
  { label: 'Contributors', value: '412', icon: Users },
];

const PREVIEW_CODE = `async function retry<T>(
  fn: () => Promise<T>,
  retries = 3
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (retries === 0) throw err;
    return retry(fn, retries - 1);
  }
}`;

export default function AuthBrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-[480px] xl:w-[560px] flex-col justify-between border-r border-zinc-800 bg-zinc-900 px-10 py-12">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <AppLogo size={36} />
        <span className="font-sans text-lg font-semibold tracking-tight text-zinc-100">
          SnippetHub
        </span>
      </div>
      {/* Main content */}
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <Zap size={11} />
            Community-driven
          </div>
          <h2 className="text-3xl font-semibold leading-tight text-zinc-100">
            The snippet library
            <br />
            <span className="text-emerald-400">built by developers</span>
          </h2>
          <p className="text-sm leading-relaxed text-zinc-500">
            Share clever solutions, discover community favorites, and never write the same boilerplate twice.
          </p>
        </div>

        {/* Code preview */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
            </div>
            <span className="text-xs font-mono text-zinc-600">typescript</span>
          </div>
          <pre className="px-4 py-3 text-xs font-mono leading-relaxed text-zinc-400 overflow-auto scrollbar-thin">
            <code>{PREVIEW_CODE}</code>
          </pre>
          <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2">
            <span className="text-xs text-zinc-600">Async retry with exponential backoff</span>
            <span className="flex items-center gap-1 text-xs text-emerald-400">
              <ThumbsUp size={11} className="fill-emerald-400" />
              38
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {STATS?.map((stat) => {
            const Icon = stat?.icon;
            return (
              <div key={`brand-stat-${stat?.label}`} className="text-center">
                <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800">
                  <Icon size={14} className="text-emerald-400" />
                </div>
                <p className="text-base font-semibold tabular-nums text-zinc-100">{stat?.value}</p>
                <p className="text-xs text-zinc-600">{stat?.label}</p>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-zinc-700">
        © 2026 SnippetHub. All rights reserved.
      </p>
    </div>
  );
}