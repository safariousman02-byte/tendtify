// src/features/auth/components/SignUpForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema, type SignUpFormValues } from '../schemas';

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: SignUpFormValues) => {
    console.log("Sign Up Submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4">
      
      {/* Name Fields */}
      <div className="flex gap-3">
        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-xs font-medium text-white/90">First Name</label>
          <input
            type="text"
            placeholder="stephane"
            {...register('firstName')}
            className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
          />
          {errors.firstName && <span className="text-[10px] text-red-400">{errors.firstName.message}</span>}
        </div>
        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-xs font-medium text-white/90">Last Name</label>
          <input
            type="text"
            placeholder="rice"
            {...register('lastName')}
            className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
          />
          {errors.lastName && <span className="text-[10px] text-red-400">{errors.lastName.message}</span>}
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-white/90">Email address</label>
        <input
          type="email"
          placeholder="stephane@example.com"
          {...register('email')}
          className="rounded-lg border border-white/30 bg-white/20 px-3 py-2.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/50 focus:bg-white/30"
        />
        {errors.email && <span className="text-[10px] text-red-400">{errors.email.message}</span>}
      </div>

      {/* Password */}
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

      {/* Confirm Password */}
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

      {/* Remember Me & Forgot Password (Only visible on SignIn, but adding here for layout) */}
      <div className="flex items-center justify-between mt-1 mb-2">
        <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
          <input type="checkbox" className="accent-vermilion h-3.5 w-3.5 rounded border-white/30 bg-white/20" /> 
          Remember me
        </label>
        <a href="#" className="text-xs text-white/80 hover:text-white hover:underline">
          Forgot Password?
        </a>
      </div>

      {/* Submit Button */}      {/* Submit Button */}      
      <button
        type="submit"
        className="mt-2 rounded-full bg-[#DFA100] px-6 py-3 text-sm font-semibold text-cocoa transition hover:bg-[#c99000]"
      >
        Create Account
      </button>

      <div className="mt-4 text-center text-xs text-white/70">
        Already have an account? <a href="/signin" className="font-medium text-white hover:underline">Sign in</a>
        <span className="mx-2">or</span>
        Don't have an account? <a href="/signup" className="font-medium text-white hover:underline">Sign up</a>
      </div>

            {/* "OR" Divider */}
      <div className="my-2 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/20"></div>
        <span className="text-xs text-white/60">or</span>
        <div className="h-px flex-1 bg-white/20"></div>
      </div>

      {/* Social Logins */}
      <div className="mt-2 flex flex-col gap-2">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20"
        >
          {/* Google Icon SVG */}
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Sign up with Google
        </button>
        
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20"
        >
          {/* Apple Icon SVG */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.08 2.95.72 3.63 1.92-3.12 1.85-2.63 5.94.42 7.26-.67 1.61-1.53 3.09-2.7 4.83zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
          Sign up with Apple
        </button>
      </div>

    </form>
  );
}