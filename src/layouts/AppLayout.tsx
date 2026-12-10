// src/layouts/AppLayout.tsx
import { type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, LogOut } from 'lucide-react';
import { useAuth } from '../features/auth/context';
import Logo from '../components/Logo';
import AppFooter from '../sections/home/AppFooter'; // <-- NEW IMPORT

export default function AppLayout({ children }: { children: ReactNode }) {
  // ... (keep the existing auth and logout logic) ...

  return (
    <div className="flex min-h-screen flex-col bg-seashell text-cocoa">
      
      <header className="sticky top-0 z-50 w-full border-b border-cocoa/5 bg-seashell/90 backdrop-blur-xl">
        {/* ... (keep the existing navbar code) ... */}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>

      {/* NEW FOOTER */}
      <AppFooter />
    </div>
  );
}