// Conexão do navegador com o Supabase (spec 006).
// Usa apenas a chave publishable no navegador (rules/08).
import { createBrowserClient } from "@supabase/ssr";

export function criarSupabaseBrowser() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
