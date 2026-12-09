import AuthLayout from '../layouts/AuthLayout';
import SignInForm from '../features/auth/components/SignInForm';

export default function SignIn() {
  return (
    <AuthLayout>
      <div className="mb-6">
        <h1 className="font-serif text-3xl text-cocoa">Welcome back</h1>
        <p className="mt-2 text-sm text-cocoa/80">
          Please enter your details to sign in.
        </p>
      </div>
      <SignInForm />
    </AuthLayout>
  );
}