'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, UserPlus } from 'lucide-react';

interface SignupValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export default function SignupForm({ onSwitchToLogin }: SignupFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupValues>();

  const password = watch('password');

  const onSubmit = async (data: SignupValues) => {
    setIsLoading(true);
    // Backend integration point: POST /api/auth/register with data
    await new Promise((r) => setTimeout(r, 900));
    toast.success('Account created! Welcome to SnippetHub.');
    setIsLoading(false);
    router.push('/snippet-feed');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Name */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="signup-name">
          Display Name <span className="text-red-400">*</span>
        </label>
        <p className="mb-1.5 text-xs text-zinc-600">This is shown on your snippets</p>
        <input
          id="signup-name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Lena Kowalski"
          className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
            errors.name
              ? 'border-red-500/50 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
          }`}
          {...register('name', {
            required: 'Display name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' },
          })}
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="signup-email">
          Email address <span className="text-red-400">*</span>
        </label>
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
            errors.email
              ? 'border-red-500/50 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
          }`}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
          })}
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="signup-password">
          Password <span className="text-red-400">*</span>
        </label>
        <p className="mb-1.5 text-xs text-zinc-600">Minimum 8 characters with at least one number</p>
        <div className="relative">
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Create a strong password"
            className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
              errors.password
                ? 'border-red-500/50 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
            }`}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Password must be at least 8 characters' },
              pattern: { value: /\d/, message: 'Password must include at least one number' },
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
        {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
      </div>

      {/* Confirm password */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="signup-confirm">
          Confirm Password <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <input
            id="signup-confirm"
            type={showConfirm ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            className={`w-full rounded-lg border bg-zinc-900 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:ring-1 ${
              errors.confirmPassword
                ? 'border-red-500/50 focus:ring-red-500/20' :'border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/30'
            }`}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (v) => v === password || 'Passwords do not match',
            })}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
            aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
          >
            {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Terms */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-900 accent-emerald-500"
            {...register('terms', { required: 'You must accept the terms to continue' })}
          />
          <span className="text-xs text-zinc-500 leading-relaxed">
            I agree to the{' '}
            <button type="button" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Terms of Service
            </button>{' '}
            and{' '}
            <button type="button" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Privacy Policy
            </button>
          </span>
        </label>
        {errors.terms && <p className="mt-1 text-xs text-red-400">{errors.terms.message}</p>}
      </div>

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
            <UserPlus size={15} />
            Create Account
          </>
        )}
      </button>

      <p className="text-center text-xs text-zinc-600">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}