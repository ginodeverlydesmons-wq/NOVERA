import { createClient } from "@supabase/supabase-js";

// GitHub Pages is a static host: these public credentials must be present at build time.
// A Supabase publishable key is designed to be included in browser code; RLS protects the data.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://fkupynlenxptlpvtutwl.supabase.co";
const publishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_wYRgJ32Aww9wwgeF7VUUZw_vMwX_5xB";

export const supabase = url && publishableKey ? createClient(url, publishableKey) : null;
