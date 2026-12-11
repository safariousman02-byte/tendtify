// src/layouts/AppLayout.tsx
import { type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, LogOut } from 'lucide-react';
import { useAuth } from '../features/auth/context';
import Logo from '../components/Logo';
import AppFooter from '../sections/home/AppFooter';

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F3] text-[#3A2318]">
      
      {/* FLOATING GLASS NAVBAR */}
      <header className="sticky top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/40 px-6 py-3 shadow-lg backdrop-blur-xl">
          
          {/* Logo */}
          <Link to="/home" className="shrink-0 transition hover:opacity-80">
            <span className="font-serif text-2xl font-semibold tracking-tight">
              Tendtify
            </span>
          </Link>

          {/* Center Links */}
          <ul className="hidden items-center gap-8 md:flex">
            <li><Link to="/home" className="text-sm font-medium text-cocoa/80 hover:text-cocoa transition">Home</Link></li>
            <li><Link to="/shop" className="text-sm font-medium text-cocoa/80 hover:text-cocoa transition">Shop</Link></li>
            <li><Link to="/collections" className="text-sm font-medium text-cocoa/80 hover:text-cocoa transition">Collections</Link></li>
            <li><Link to="/about" className="text-sm font-medium text-cocoa/80 hover:text-cocoa transition">About</Link></li>
          </ul>

          {/* Right Side: Search + Icons */}
          <div className="flex items-center gap-3">
            
            {/* Search Bar */}
            <div className="hidden items-center rounded-full bg-white/50 px-3 py-2 lg:flex border border-white/40">
              <Search size={16} className="text-cocoa/50" />
              <input 
                type="text" 
                placeholder="Search" 
                className="w-32 bg-transparent pl-2 text-xs text-cocoa placeholder-cocoa/50 outline-none"
              />
            </div>

            {/* Cart Icon (with orange dot) */}
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/50 text-cocoa transition hover:bg-white border border-white/40">
              <ShoppingBag size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-vermilion ring-2 ring-white/50"></span>
            </button>

            {/* Wishlist Icon */}
            <button className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/50 text-cocoa transition hover:bg-white border border-white/40">
              <Heart size={18} />
            </button>

            {/* Profile Avatar */}
            <div className="ml-2 flex items-center gap-2">
              <button onClick={() => navigate('/profile')} className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img 
                  src={user?.image || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=3A2318&color=fff`} 
                  alt="Profile" 
                  className="h-full w-full object-cover"
                />
              </button>
              <button 
                onClick={handleLogout}
                title="Log out"
                className="hidden text-cocoa/40 hover:text-vermilion sm:block"
              >
                <LogOut size={18} />
              </button>
            </div>

          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>

      <AppFooter />
    </div>
  );
}