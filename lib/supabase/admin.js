// Conexão de servidor com o Supabase usando a chave secreta (rules/08).
// Somente código do servidor (server actions, rotas, componentes de servidor).
// Nunca use em componente de navegador e nunca com prefixo NEXT_PUBLIC_.
import { createServerClient } from "@supabase/ssr";

export function criarSupabaseAdmin({ cookies }) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY,
    { cookies }
  );
}
