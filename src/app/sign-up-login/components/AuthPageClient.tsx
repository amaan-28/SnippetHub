'use client';

import React, { useState } from 'react';
import { Toaster } from 'sonner';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AuthBrandPanel from './AuthBrandPanel';

export default function AuthPageClient() {
  const [tab, setTab] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <Toaster position="bottom-right" theme="dark" richColors />

      {/* Left brand panel */}
      <AuthBrandPanel />

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-8 lg:px-12">
        <div className="w-full max-w-md space-y-6">
          {/* Tab switcher */}
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
              {tab === 'login' ? 'Welcome back' : 'Create account'}
            </h1>
            <p className="text-sm text-zinc-500">
              {tab === 'login' ?'Sign in to upvote snippets and track your contributions' :'Join SnippetHub to share and discover code snippets'}
            </p>
          </div>

          {/* Tab pills */}
          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-1">
            {(['login', 'signup'] as const).map((t) => (
              <button
                key={`tab-${t}`}
                onClick={() => setTab(t)}
                className={`flex-1 rounded-md py-2 text-sm font-medium transition-all duration-150 ${
                  tab === t
                    ? 'bg-zinc-700 text-zinc-100 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {t === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="animate-fade-in">
            {tab === 'login' ? (
              <LoginForm onSwitchToSignup={() => setTab('signup')} />
            ) : (
              <SignupForm onSwitchToLogin={() => setTab('login')} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}