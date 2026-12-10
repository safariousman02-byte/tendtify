// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/context';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // If not logged in, redirect to signin. 
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  // If logged in, render the child routes (like the Dashboard)
  return <Outlet />;
}