// src/pages/SignIn.tsx
import AuthLayout from '../layouts/AuthLayout';
import SignInForm from '../features/auth/components/SignInForm';

export default function SignIn() {
  return (
    <AuthLayout>
      <div className="mb-6 text-center text-white">
        <h1 className="font-serif text-3xl">Welcome back</h1>
        <p className="mt-1 text-xs text-white/80">
          Enter your details to sign in to your account.
        </p>
      </div>
      <SignInForm />
    </AuthLayout>
  );
}