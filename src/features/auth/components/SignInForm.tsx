// src/features/auth/components/SignInForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInSchema, type SignInFormValues } from '../schemas';

export default function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInFormValues) => {
    console.log("Sign In Form:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-cocoa">Email</label>
        <input
          type="text"
          placeholder="Enter your email"
          {...register('username')}
          className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa placeholder-cocoa/50 outline-none transition focus:border-cocoa/50 focus:bg-white/80"
        />
        {errors.username && <span className="text-xs text-red-600">{errors.username.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-cocoa">Password</label>
        <input
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          {...register('password')}
          className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa placeholder-cocoa/50 outline-none transition focus:border-cocoa/50 focus:bg-white/80"
        />
        {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
      </div>

      <div className="flex items-center justify-between mt-2 mb-2">
        <label className="flex items-center gap-2 text-xs text-cocoa/80">
          <input type="checkbox" className="accent-cocoa" /> Remember me
        </label>
        <a href="#" className="text-xs text-cocoa/80 hover:text-cocoa hover:underline">
          Forgot Password?
        </a>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-cocoa px-6 py-3 text-sm font-medium text-seashell transition hover:bg-cocoa/90"
      >
        Sign In
      </button>
    </form>
  );
}