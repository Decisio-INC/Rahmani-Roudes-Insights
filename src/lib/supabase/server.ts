import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";

export function createSupabaseAdminClient() {
  if (!isSupabaseConfigured()) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}

export async function createSignedStorageUrl(storagePath: string, expiresInSeconds = 300) {
  const client = createSupabaseAdminClient();
  if (!client) return null;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "rri-reports-private";
  const { data, error } = await client.storage
    .from(bucket)
    .createSignedUrl(storagePath, expiresInSeconds);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
