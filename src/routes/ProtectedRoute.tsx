// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/context';

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // 1. If we are still checking the session, show a blank screen (or a loader)
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-seashell">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cocoa border-t-transparent" />
      </div>
    );
  }

  // 2. If not logged in, redirect to signin
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  // 3. If logged in, render the child routes
  return <Outlet />;
}