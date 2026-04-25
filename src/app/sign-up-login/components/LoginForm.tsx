'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, LogIn, Copy, Check } from 'lucide-react';

interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

interface Credential {
  role: string;
  email: string;
  password: string;
}

const DEMO_CREDENTIALS: Credential[] = [
  { role: 'Admin', email: 'admin@snippethub.dev', password: 'Admin@Hub2026' },
  { role: 'User', email: 'dev@snippethub.dev', password: 'Dev@Hub2026' },
];

interface LoginFormProps {
  onSwitchToSignup: () => void;
}

export default function LoginForm({ onSwitchToSignup }: LoginFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ defaultValues: { remember: false } });

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const autofill = (cred: Credential) => {
    setValue('email', cred.email);
    setValue('password', cred.password);
  };

  const onSubmit = async (data: LoginValues) => {
    setIsLoading(true);
    // Backend integration point: POST /api/auth/login with data
    await new Promise((r) => setTimeout(r, 800));

    const match = DEMO_CREDENTIALS.find(
      (c) => c.email === data.email && c.password === data.password
    );

    if (!match) {
      setIsLoading(false);
      setError('email', {
        message: 'Invalid credentials — use the demo accounts below to sign in',
      });
      return;
    }

    toast.success(`Signed in as ${match.role}`);
    setIsLoading(false);

    if (match.role === 'Admin') {
      router.push('/admin-panel');
    } else {
      router.push('/snippet-feed');
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Email */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="login-email">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@snippethub.dev"
            className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
              errors.email
                ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
            }`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="login-password">
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Your password"
              className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
                errors.password
                  ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
              }`}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-900 accent-emerald-500"
              {...register('remember')}
            />
            <span className="text-xs text-zinc-500">Remember me</span>
          </label>
          <button type="button" className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
            Forgot password?
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full min-h-[40px] items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition-all duration-150 hover:bg-emerald-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          ) : (
            <>
              <LogIn size={15} />
              Sign In
            </>
          )}
        </button>
      </form>

      {/* Demo credentials */}
      <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
        <p className="mb-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
          Demo Accounts
        </p>
        <div className="space-y-2">
          {DEMO_CREDENTIALS.map((cred) => (
            <div
              key={`cred-${cred.role}`}
              className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                  cred.role === 'Admin' ?'bg-amber-500/10 text-amber-400' :'bg-blue-500/10 text-blue-400'
                }`}>
                  {cred.role}
                </span>
                <span className="truncate text-xs font-mono text-zinc-400">{cred.email}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(cred.email, `${cred.role}-email`)}
                  className="rounded p-1 text-zinc-600 hover:text-zinc-300 transition-colors"
                  aria-label={`Copy ${cred.role} email`}
                >
                  {copiedField === `${cred.role}-email` ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                </button>
                <button
                  type="button"
                  onClick={() => autofill(cred)}
                  className="rounded-md bg-zinc-800 px-2 py-1 text-xs font-medium text-zinc-300 hover:bg-zinc-700 transition-colors"
                >
                  Use
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-zinc-600">
        No account?{' '}
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Sign up for free
        </button>
      </p>
    </div>
  );
}