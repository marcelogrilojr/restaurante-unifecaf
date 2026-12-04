// Conexão do servidor com o Supabase (spec 006).
// Usada em ações do servidor que precisam de sessão (ex.: admin).
import { createServerClient } from "@supabase/ssr";

export function criarSupabaseServidor({ cookies }) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { cookies }
  );
}
