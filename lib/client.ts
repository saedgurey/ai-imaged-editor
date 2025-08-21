import { createClient } from "@supabase/supabase-js";
import { auth } from "@clerk/nextjs/server";

// Enhanced client with better error handling and token management
export const createSupabaseClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables");
  }

  return createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: false,
      },
      global: {
        headers: {
          'x-application-name': 'ai-image-editor',
        },
      },
      // Enhanced access token function with better error handling
      accessToken: async () => {
        try {
          const { getToken } = await auth();
          const token = await getToken({ template: 'supabase' });
          return token || null;
        } catch (error) {
          console.error('Error getting Supabase access token:', error);
          return null;
        }
      },
    }
  );
};

// Client-side version for browser usage
export const createSupabaseClientSide = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables");
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
    },
  });
};