// src/pages/SignUp.tsx
import AuthLayout from '../layouts/AuthLayout';
import SignUpForm from '../features/auth/components/SignUpForm';

export default function SignUp() {
  return (
    <AuthLayout>
      <div className="mb-6 text-white">
        <h1 className="font-serif text-3xl">Create account</h1>
        <p className="mt-1 text-xs text-white/70">
          Enter your details to register with us.
        </p>
      </div>
      <SignUpForm />
    </AuthLayout>
  );
}