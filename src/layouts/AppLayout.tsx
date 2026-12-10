// src/layouts/AppLayout.tsx
import { type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, LogOut } from 'lucide-react';
import { useAuth } from '../features/auth/context';
import Logo from '../components/Logo';

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-seashell text-cocoa">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-cocoa/5 bg-seashell/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          
          {/* Left: Logo */}
          <Link to="/home" className="shrink-0 transition hover:opacity-80">
            <Logo />
          </Link>

          {/* Center: Search Bar */}
          <div className="hidden flex-1 justify-center md:flex">
            <div className="group relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-cocoa/40 transition group-focus-within:text-cocoa" size={18} />
              <input
                type="text"
                placeholder="Search for pieces, brands, or styles..."
                className="w-full rounded-full border border-white/50 bg-white/40 py-2.5 pl-11 pr-4 text-sm text-cocoa placeholder-cocoa/50 shadow-sm outline-none backdrop-blur-md transition focus:border-cocoa/20 focus:bg-white/80 focus:shadow-md"
              />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Mobile Search Icon */}
            <button className="rounded-full p-2.5 text-cocoa/70 transition hover:bg-white/40 hover:text-cocoa md:hidden">
              <Search size={20} />
            </button>
            
            {/* Cart */}
            <button className="relative rounded-full p-2.5 text-cocoa/70 transition hover:bg-white/40 hover:text-cocoa">
              <ShoppingBag size={20} />
              <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-vermilion ring-2 ring-seashell"></span>
            </button>

            {/* Profile Dropdown (Simplified) */}
            <div className="flex items-center gap-3 border-l border-cocoa/10 pl-2 sm:pl-4">
              <div className="flex items-center gap-2.5 rounded-full border border-white/50 bg-white/40 py-1 pl-1 pr-3 shadow-sm backdrop-blur-md">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cocoa text-sm font-medium text-seashell">
                  {user?.firstName?.charAt(0) || 'U'}
                </div>
                <span className="hidden text-sm font-medium text-cocoa sm:block">
                  {user?.firstName || 'User'}
                </span>
              </div>
              
              <button 
                onClick={handleLogout}
                title="Log out"
                className="rounded-full p-2 text-cocoa/50 transition hover:bg-vermilion/10 hover:text-vermilion"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}