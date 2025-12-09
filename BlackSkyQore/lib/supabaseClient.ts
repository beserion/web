import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Provided credentials
const PROVIDED_URL = 'https://naguagzcnopkkhdznkaq.supabase.co';
const PROVIDED_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5hZ3VhZ3pjbm9wa2toZHpua2FxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyODAyMzksImV4cCI6MjA4MDg1NjIzOX0.N8L6ZFZaFvZpk19H9NvGtZj4FWqpchLXbgvOwYA8RUY';

// Support for both Create React App (process.env) and Vite (import.meta.env), falling back to provided constants
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || (import.meta as any).env?.VITE_SUPABASE_URL || PROVIDED_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || PROVIDED_KEY;

let client: SupabaseClient;
export let isSupabaseConfigured = false;

if (supabaseUrl && supabaseAnonKey) {
  try {
    client = createClient(supabaseUrl, supabaseAnonKey);
    isSupabaseConfigured = true;
  } catch (error) {
    console.error('Failed to initialize Supabase client:', error);
    // Fallback mock to prevent crash
    client = createMockClient();
  }
} else {
  console.warn('Supabase credentials missing.');
  client = createMockClient();
}

function createMockClient() {
  return {
    supabaseUrl: '', 
    from: () => ({
      select: () => ({
        eq: () => ({
          eq: () => ({
            eq: () => ({
              single: async () => ({ data: null, error: { message: 'Supabase not configured' } }),
              maybeSingle: async () => ({ data: null, error: { message: 'Supabase not configured' } })
            })
          })
        }),
        insert: async () => ({ data: null, error: { message: 'Supabase not configured' } })
      }),
      insert: async () => ({ data: null, error: { message: 'Supabase not configured' } })
    }),
    storage: {
      from: () => ({
        getPublicUrl: () => ({ data: { publicUrl: '' } })
      })
    }
  } as unknown as SupabaseClient;
}

export const supabase = client;