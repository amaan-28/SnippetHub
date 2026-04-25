'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { type Snippet } from '@/lib/snippetData';

interface AdminLanguageChartProps {
  snippets: Snippet[];
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number; name: string }[] }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 shadow-xl">
        <p className="text-xs font-medium text-zinc-300">{payload[0].name}</p>
        <p className="text-sm font-semibold tabular-nums text-emerald-400">
          {payload[0].value} snippet{payload[0].value !== 1 ? 's' : ''}
        </p>
      </div>
    );
  }
  return null;
};

export default function AdminLanguageChart({ snippets }: AdminLanguageChartProps) {
  const langCount: Record<string, number> = {};
  snippets.forEach((s) => {
    langCount[s.language] = (langCount[s.language] || 0) + 1;
  });

  const data = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .map(([lang, count]) => ({ name: lang, count }));

  const BAR_COLORS: Record<string, string> = {
    JavaScript: '#f59e0b',
    Python: '#3b82f6',
    TypeScript: '#6366f1',
    HTML: '#f97316',
    CSS: '#a855f7',
    Java: '#ef4444',
    'C++': '#06b6d4',
    Go: '#22d3ee',
    Rust: '#fb923c',
    SQL: '#10b981',
  };

  return (
    <div className="h-full rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <p className="mb-3 text-xs font-medium tracking-wide text-zinc-500 uppercase">
        Snippets by Language
      </p>
      {data.length === 0 ? (
        <div className="flex h-32 items-center justify-center text-xs text-zinc-600">
          No data to display
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 4 }} barSize={14}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#71717a', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              interval={0}
              angle={-30}
              textAnchor="end"
              height={40}
            />
            <YAxis
              tick={{ fill: '#71717a', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="count" radius={[3, 3, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={`cell-${entry.name}`}
                  fill={BAR_COLORS[entry.name] || '#10b981'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}