// src/features/auth/context.tsx
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AuthUser } from '../../types/auth';

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Load user from localStorage on first load (so login survives page refresh)
  useEffect(() => {
    const storedUser = localStorage.getItem('tendify_user');
    const storedToken = localStorage.getItem('tendify_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  const login = (newUser: AuthUser, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem('tendify_user', JSON.stringify(newUser));
    localStorage.setItem('tendify_token', newToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('tendify_user');
    localStorage.removeItem('tendify_token');
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook so components don't have to import useContext every time
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}