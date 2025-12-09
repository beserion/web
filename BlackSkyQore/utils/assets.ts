
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

/**
 * Generates a public URL for an asset in Supabase storage.
 * If Supabase is not configured or the asset is missing, it returns the fallback.
 * 
 * @param path The path of the file in the 'site-assets' bucket (e.g., 'logo.png')
 * @param fallback The local fallback path (e.g., '/logo.png')
 */
export const getAssetUrl = (path: string, fallback: string): string => {
  // If no Supabase URL is configured, immediately return fallback
  if (!isSupabaseConfigured) return fallback;

  const { data } = supabase.storage.from('site-assets').getPublicUrl(path);
  
  return data.publicUrl || fallback;
};
