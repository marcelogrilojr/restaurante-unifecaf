// Ações do servidor para login e logout do dono (spec 008, R03/R06).
// Usa a conexão de servidor com a chave secreta (lib/supabase/admin.js).
// Conferencia de email e senha feita pela função verificar_login do banco.
// Senha nunca é guardada nem registrada em texto: apenas o hash (rules/08).

"use server";

import { criarSupabaseAdmin } from "../../../lib/supabase/admin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";

// Faz login do dono com e-mail e senha.
// useActionState chama a action com (previousState, formData).
export async function signIn(previousState, formData) {
  "use server";
  const email = formData.get("email");
  const senha = formData.get("senha");

  const cookieStore = await cookies();
  const supabase = criarSupabaseAdmin({ cookies: cookieStore });

  // Confere email e senha na função do banco; devolve apenas o id (ou null).
  const { data: usuarioId, error } = await supabase.rpc(
    "verificar_login",
    { p_email: email, p_senha: senha }
  );

  if (error || !usuarioId) {
    return { erro: "E-mail ou senha inválidos." };
  }

  // Cria a sessão na tabela sessoes (código aleatório, valida 8 horas).
  const codigo = crypto.randomBytes(24).toString("hex");
  const expira_em = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString();

  const { error: erroSessao } = await supabase.from("sessoes").insert({
    codigo,
    usuario_id: usuarioId,
    expira_em,
  });

  if (erroSessao) {
    return { erro: "E-mail ou senha inválidos." };
  }

  // Define o cookie httpOnly da sessão.
  cookieStore.set("grilos_sessao", codigo, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 60 * 60,
  });

  redirect("/admin");
}

// Encerra a sessão do dono.
export async function signOut() {
  "use server";
  const cookieStore = await cookies();
  const supabase = criarSupabaseAdmin({ cookies: cookieStore });

  // Apaga a sessão da tabela.
  const codigo = cookieStore.get("grilos_sessao")?.value;
  if (codigo) {
    await supabase.from("sessoes").delete().eq("codigo", codigo);
  }

  // Remove o cookie.
  cookieStore.set("grilos_sessao", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  redirect("/");
}
