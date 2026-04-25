import React from 'react';
import { type Snippet } from '@/lib/snippetData';
import { Code2, TrendingUp, Calendar, Award } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface FeedStatsProps {
  snippets: Snippet[];
}

export default function FeedStats({ snippets }: FeedStatsProps) {
  const active = snippets.filter((s) => s.status !== 'removed');
  const total = active.length;

  const langCount: Record<string, number> = {};
  active.forEach((s) => {
    langCount[s.language] = (langCount[s.language] || 0) + 1;
  });
  const topLang = Object.entries(langCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

  const topSnippet = [...active].sort((a, b) => b.votes - a.votes)[0];

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const thisWeek = active.filter((s) => new Date(s.createdAt) >= weekAgo).length;

  const stats = [
    {
      label: 'Total Snippets',
      value: total.toString(),
      icon: Code2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      ring: 'ring-emerald-500/20',
      glow: 'shadow-emerald-500/10',
    },
    {
      label: 'Top Language',
      value: topLang,
      icon: TrendingUp,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      ring: 'ring-blue-500/20',
      glow: 'shadow-blue-500/10',
    },
    {
      label: 'Most Upvoted',
      value: topSnippet ? `${topSnippet.votes} votes` : '—',
      icon: Award,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      ring: 'ring-amber-500/20',
      glow: 'shadow-amber-500/10',
    },
    {
      label: 'Added This Week',
      value: thisWeek.toString(),
      icon: Calendar,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      ring: 'ring-violet-500/20',
      glow: 'shadow-violet-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={`stat-${stat.label}`}
            className={`group flex items-center gap-3.5 rounded-2xl border border-zinc-800/80 bg-[hsl(222,16%,8%)] px-4 py-3.5 transition-all duration-200 hover:border-zinc-700/80 shadow-sm ${stat.glow}`}
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.bg} ring-1 ${stat.ring} transition-transform duration-200 group-hover:scale-105`}>
              <Icon size={18} className={stat.color} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-widest text-zinc-600 uppercase">{stat.label}</p>
              <p className="mt-0.5 truncate text-lg font-bold tabular-nums text-zinc-100 leading-tight">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}