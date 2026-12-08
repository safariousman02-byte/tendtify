// src/lib/apiClient.ts

export async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    // Throw the error message from the API (e.g., "Invalid credentials")
    throw new Error(data.message || 'Something went wrong');
  }

  return data as T;
}