// src/features/auth/components/SignUpForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { signUpSchema, type SignUpFormValues } from '../schemas';
import { signUpWithEmail } from '../api';
import { useState } from 'react';

export default function SignUpForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setIsLoading(true);
    setApiError(null);
    try {
      await signUpWithEmail(data.email, data.password, data.firstName, data.lastName);
      
      // Supabase might require email confirmation depending on settings.
      // For now, we redirect to home (if confirmation is off) or to signin.
      navigate('/home'); 
    } catch (error: any) {
      setApiError(error.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4">
      
      {apiError && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
          {apiError}
        </div>
      )}

      <div className="flex gap-3">
        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-xs font-medium text-white/90">First Name</label>
          <input
            type="text"
            placeholder="John"
            {...register('firstName')}
            className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
          />
          {errors.firstName && <span className="text-[10px] text-red-400">{errors.firstName.message}</span>}
        </div>
        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-xs font-medium text-white/90">Last Name</label>
          <input
            type="text"
            placeholder="Doe"
            {...register('lastName')}
            className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
          />
          {errors.lastName && <span className="text-[10px] text-red-400">{errors.lastName.message}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Email address</label>
        <input
          type="email"
          placeholder="jane@example.com"
          {...register('email')}
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.email && <span className="text-[10px] text-red-400">{errors.email.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Password</label>
        <input
          type="password"
          placeholder="••••••••"
          {...register('password')}
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.password && <span className="text-[10px] text-red-400">{errors.password.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Confirm Password</label>
        <input
          type="password"
          placeholder="••••••••"
          {...register('confirmPassword')}
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.confirmPassword && <span className="text-[10px] text-red-400">{errors.confirmPassword.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-2 rounded-full bg-[#DFA100] px-6 py-3 text-sm font-semibold text-cocoa transition hover:bg-[#c99000] disabled:opacity-50"
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </button>
    </form>
  );
}