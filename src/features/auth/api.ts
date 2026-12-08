// src/features/auth/api.ts
import { fetchApi } from '../../lib/apiClient';
import { AUTH_ENDPOINTS } from '../../config/api';
import type { LoginCredentials, LoginResponse } from '../../types/auth';

export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
  return fetchApi<LoginResponse>(AUTH_ENDPOINTS.login, {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}