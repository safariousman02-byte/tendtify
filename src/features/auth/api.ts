// src/features/auth/api.ts
import { supabase } from '../../lib/supabaseClient';

// 1. SIGN IN with Email and Password
export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);
  return data;
}

// 2. SIGN UP with Email and Password
export async function signUpWithEmail(email: string, password: string, firstName: string, lastName: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    // We pass the name in the "metadata" so we can save it to the profiles table later
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  });

  if (error) throw new Error(error.message);
  return data;
}

// 3. SIGN OUT
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}