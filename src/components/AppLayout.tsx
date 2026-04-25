import React from 'react';
import Topbar from './Topbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[hsl(222,18%,6%)] text-zinc-100">
      <Topbar />
      <main className="mx-auto max-w-screen-2xl px-4 py-7 lg:px-8 xl:px-10 2xl:px-16">
        {children}
      </main>
    </div>
  );
}