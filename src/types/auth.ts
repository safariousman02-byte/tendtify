
export type UserRole = 'customer' | 'admin' | 'super_admin';

export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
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