// src/features/auth/components/SignInForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { signInSchema, type SignInFormValues } from '../schemas';
import { signInWithEmail } from '../api';
import { useState } from 'react';

export default function SignInForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormValues) => {
    setIsLoading(true);
    setApiError(null);
    try {
      // Call the Supabase API
      await signInWithEmail(data.username, data.password); // Note: we are using 'username' as email for now
      navigate('/home');
    } catch (error: any) {
      setApiError(error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4">
      
      {/* Error Message Box */}
      {apiError && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
          {apiError}
        </div>
      )}

      {/* Username/Email Field */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Email</label>
        <input
          type="text"
          placeholder="emilys@example.com"
          {...register('username')} // Still using 'username' in schema, but treat as email
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.username && <span className="text-[10px] text-red-400">{errors.username.message}</span>}
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Password</label>
        <input
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          {...register('password')}
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.password && <span className="text-[10px] text-red-400">{errors.password.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-2 rounded-full bg-[#DFA100] px-6 py-3 text-sm font-semibold text-cocoa transition hover:bg-[#c99000] disabled:opacity-50"
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </button>
    </form>
  );
}