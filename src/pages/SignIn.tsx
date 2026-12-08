// src/pages/SignIn.tsx
import AuthLayout from "../layouts/AuthLayout"
import SignInForm from '../features/auth/components/SignInForm';

export default function SignIn() {
  return (
    <AuthLayout>
      <SignInForm />
    </AuthLayout>
  );
}