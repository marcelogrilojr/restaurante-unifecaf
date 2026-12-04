// Middleware do Restaurante Grilos (spec 008, R04).
// Protege todas as rotas /admin, exceto /admin/login.
// Conferencia de sessao feita na tabela sessoes pelo cookie grilos_sessao (rules/08).
// Sem sessao valida, redireciona para /admin/login.

import { NextResponse } from "next/server";
import { criarSupabaseAdmin } from "./lib/supabase/admin";

export default async function proxy(request) {
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = criarSupabaseAdmin({
    cookies: {
      get(name) {
        return request.cookies.get(name)?.value;
      },
      set(name, value, options) {
        response.cookies.set({ name, value, ...options });
      },
      remove(name, options) {
        response.cookies.set({ name, value: "", ...options });
      },
    },
  });

  const caminho = request.nextUrl.pathname;
  const ehAdmin = caminho.startsWith("/admin");
  const ehLogin = caminho === "/admin/login";

  // Confere se há uma sessão válida na tabela sessoes.
  let sessaoValida = false;
  try {
    const codigo = request.cookies.get("grilos_sessao")?.value;
    if (codigo) {
      const agora = new Date().toISOString();
      const { data } = await supabase
        .from("sessoes")
        .select("usuario_id")
        .eq("codigo", codigo)
        .gt("expira_em", agora)
        .single();
      sessaoValida = !!data;
    }
  } catch {
    sessaoValida = false;
  }

  // Se está em uma rota /admin (exceto login) e não tem sessão, redireciona.
  if (ehAdmin && !ehLogin && !sessaoValida) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  // Se está na página de login e já tem sessão válida, redireciona para o painel.
  if (ehLogin && sessaoValida) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
