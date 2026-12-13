// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/contact" element={<Contact />} />

      {/* Protected Routes (Requires Login) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Dashboard />} />
      </Route>

      {/* Admin Routes (Requires admin or super_admin role) */}
      <Route element={<AdminRoute />}>
        {/* We will build this page in a later step */}
        <Route path="/admin" element={<div className="p-8">Admin Dashboard Coming Soon</div>} />
      </Route>
    </Routes>
  );
}