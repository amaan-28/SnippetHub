import React from 'react';
import { type Snippet } from '@/lib/snippetData';
import { Code2, Flag, Trash2, Users, ThumbsUp, TrendingDown } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface AdminStatsProps {
  snippets: Snippet[];
}

export default function AdminStats({ snippets }: AdminStatsProps) {
  const total = snippets.length;
  const active = snippets.filter((s) => s.status === 'active').length;
  const flagged = snippets.filter((s) => s.status === 'flagged').length;
  const removed = snippets.filter((s) => s.status === 'removed').length;
  const authors = new Set(snippets.map((s) => s.author)).size;
  const totalVotes = snippets.reduce((sum, s) => sum + s.votes, 0);

  const stats = [
    {
      label: 'Total Snippets',
      value: total.toString(),
      sub: `${active} active`,
      icon: Code2,
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
    },
    {
      label: 'Flagged',
      value: flagged.toString(),
      sub: flagged > 0 ? 'Needs review' : 'All clear',
      icon: Flag,
      iconBg: flagged > 0 ? 'bg-amber-500/10' : 'bg-zinc-800',
      iconColor: flagged > 0 ? 'text-amber-400' : 'text-zinc-600',
      alert: flagged > 0,
    },
    {
      label: 'Removed',
      value: removed.toString(),
      sub: 'Moderated out',
      icon: Trash2,
      iconBg: removed > 0 ? 'bg-red-500/10' : 'bg-zinc-800',
      iconColor: removed > 0 ? 'text-red-400' : 'text-zinc-600',
    },
    {
      label: 'Contributors',
      value: authors.toString(),
      sub: 'Unique authors',
      icon: Users,
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-400',
    },
    {
      label: 'Total Upvotes',
      value: totalVotes.toString(),
      sub: 'Community votes',
      icon: ThumbsUp,
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-400',
    },
    {
      label: 'Flag Rate',
      value: total > 0 ? `${Math.round((flagged / total) * 100)}%` : '0%',
      sub: 'Of all submissions',
      icon: TrendingDown,
      iconBg: 'bg-zinc-800',
      iconColor: 'text-zinc-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={`admin-stat-${stat.label}`}
            className={`flex items-center gap-3 rounded-xl border bg-zinc-900 px-4 py-3 ${
              stat.alert ? 'border-amber-500/30' : 'border-zinc-800'
            }`}
          >
            <div className={`rounded-lg p-2 ${stat.iconBg}`}>
              <Icon size={16} className={stat.iconColor} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase truncate">{stat.label}</p>
              <p className="mt-0.5 text-xl font-semibold tabular-nums text-zinc-100">{stat.value}</p>
              <p className="text-xs text-zinc-600">{stat.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}