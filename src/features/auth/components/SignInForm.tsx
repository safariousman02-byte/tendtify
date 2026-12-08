// src/features/auth/components/SignInForm.tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { signInSchema, type SignInFormValues } from '../schemas';
import { loginUser } from '../api';
import { useAuth } from '../context';

export default function SignInForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // Setup react-hook-form with Zod validation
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
      const response = await loginUser(data);
      // Save user and token to global context (and localStorage)
      login(response, response.accessToken);
      
      // Redirect to the dashboard/home page (we will create this route later)
      navigate('/dashboard'); 
    } catch (error: any) {
      setApiError(error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-5">
      
      {/* API Error Message */}
      {apiError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700">
          {apiError}
        </div>
      )}

      {/* Username Field */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-cocoa/80">Username</label>
        <input
          type="text"
          placeholder="e.g. emilys"
          {...register('username')}
          className="rounded-full border border-white/50 bg-white/50 px-5 py-3 text-sm text-cocoa placeholder-cocoa/40 outline-none transition focus:border-cocoa/30 focus:bg-white/70"
        />
        {errors.username && (
          <span className="text-xs text-red-600 pl-2">{errors.username.message}</span>
        )}
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-cocoa/80">Password</label>
        <input
          type="password"
          placeholder="e.g. emilyspass"
          {...register('password')}
          className="rounded-full border border-white/50 bg-white/50 px-5 py-3 text-sm text-cocoa placeholder-cocoa/40 outline-none transition focus:border-cocoa/30 focus:bg-white/70"
        />
        {errors.password && (
          <span className="text-xs text-red-600 pl-2">{errors.password.message}</span>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="mt-2 rounded-full bg-cocoa px-7 py-3 text-sm font-medium text-seashell transition hover:bg-cocoa/90 disabled:opacity-70"
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </button>
    </form>
  );
}