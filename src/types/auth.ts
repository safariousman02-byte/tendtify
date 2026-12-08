// src/types/auth.ts

// User object returned by DummyJSON auth API
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

// Login request payload
export interface LoginCredentials {
  username: string;
  password: string;
}

// Response from /auth/login (user fields + tokens)
export interface LoginResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}