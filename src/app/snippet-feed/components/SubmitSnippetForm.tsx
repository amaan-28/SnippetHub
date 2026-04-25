'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LANGUAGES, type Language, type Snippet } from '@/lib/snippetData';
import { toast } from 'sonner';
import { Send, Code2, Sparkles } from 'lucide-react';

interface FormValues {
  title: string;
  author: string;
  language: Language;
  code: string;
}

interface SubmitSnippetFormProps {
  onAdd: (snippet: Snippet) => void;
}

export default function SubmitSnippetForm({ onAdd }: SubmitSnippetFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { language: 'JavaScript' },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));

    const newSnippet: Snippet = {
      id: `snip-${Date.now()}`,
      title: data.title.trim(),
      author: data.author.trim(),
      language: data.language,
      code: data.code,
      votes: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    onAdd(newSnippet);
    reset();
    setIsSubmitting(false);
    toast.success('Snippet shared successfully!');
  };

  const inputBase = 'w-full rounded-xl border bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all duration-200 focus:ring-2';
  const inputNormal = `${inputBase} border-zinc-800/80 focus:border-emerald-500/40 focus:ring-emerald-500/15`;
  const inputError = `${inputBase} border-red-500/50 focus:border-red-500/60 focus:ring-red-500/15`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-[hsl(222,16%,8%)]">
      {/* Top accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

      <div className="p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/12 ring-1 ring-emerald-500/25">
            <Code2 size={16} className="text-emerald-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-zinc-100">Share a Snippet</h2>
            <p className="text-xs text-zinc-600">Syntax highlighting applied automatically</p>
          </div>
          <div className="ml-auto flex items-center gap-1 rounded-full bg-zinc-800/60 px-2.5 py-1 text-xs text-zinc-500">
            <Sparkles size={11} className="text-amber-400" />
            Auto-highlight
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Title */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-zinc-400" htmlFor="title">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Debounce function in vanilla JS"
                className={errors.title ? inputError : inputNormal}
                {...register('title', {
                  required: 'Title is required',
                  minLength: { value: 5, message: 'Title must be at least 5 characters' },
                  maxLength: { value: 80, message: 'Title cannot exceed 80 characters' },
                })}
              />
              {errors.title && (
                <p className="mt-1.5 text-xs text-red-400">{errors.title.message}</p>
              )}
            </div>

            {/* Author */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-400" htmlFor="author">
                Your Name <span className="text-red-400">*</span>
              </label>
              <input
                id="author"
                type="text"
                placeholder="e.g. Lena Kowalski"
                className={errors.author ? inputError : inputNormal}
                {...register('author', {
                  required: 'Author name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                })}
              />
              {errors.author && (
                <p className="mt-1.5 text-xs text-red-400">{errors.author.message}</p>
              )}
            </div>

            {/* Language */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-400" htmlFor="language">
                Language <span className="text-red-400">*</span>
              </label>
              <select
                id="language"
                className="w-full rounded-xl border border-zinc-800/80 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/15 transition-all duration-200"
                {...register('language', { required: 'Language is required' })}
              >
                {LANGUAGES.map((lang) => (
                  <option key={`lang-opt-${lang}`} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
              {errors.language && (
                <p className="mt-1.5 text-xs text-red-400">{errors.language.message}</p>
              )}
            </div>

            {/* Code */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-zinc-400" htmlFor="code">
                Code <span className="text-red-400">*</span>
              </label>
              <textarea
                id="code"
                rows={8}
                placeholder={`// Paste your code here\nfunction example() {\n  return 'hello world';\n}`}
                className={`${errors.code ? inputError : inputNormal} font-mono text-xs resize-y scrollbar-thin`}
                {...register('code', {
                  required: 'Code is required',
                  minLength: { value: 10, message: 'Code must be at least 10 characters' },
                })}
              />
              {errors.code && (
                <p className="mt-1.5 text-xs text-red-400">{errors.code.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-zinc-800/60 pt-4">
            <p className="mr-auto text-xs text-zinc-600">
              <span className="text-red-400">*</span> Required fields
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-all duration-150"
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-w-[130px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:from-emerald-400 hover:to-emerald-300 hover:shadow-emerald-500/35 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : (
                <>
                  <Send size={14} />
                  Share Snippet
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}