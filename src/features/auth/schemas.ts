// src/features/auth/schemas.ts
import { z } from 'zod';

// Validate the Sign-In form fields
export const signInSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// Automatically infer the TypeScript type from the schema
export type SignInFormValues = z.infer<typeof signInSchema>;
