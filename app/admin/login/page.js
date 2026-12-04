// Página de login do dono (spec 008, R03).
// Formulário de e-mail e senha, validado no servidor pela função verificar_login.
// Login errado mostra apenas "E-mail ou senha inválidos" (rules/08, RN04).

"use client";

import { useActionState } from "react";
import { signIn } from "./action";

export default function LoginPage() {
  const [estado, formAction, pendente] = useActionState(signIn, null);

  return (
    <div className="admin-pagina">
      <h2>Entrar — Área do Dono</h2>
      {estado?.erro && (
        <p className="erro-login" role="alert">
          {estado.erro}
        </p>
      )}
      <form action={formAction} className="admin-form">
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="seu@email.com"
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input type="password" id="senha" name="senha" required />
        </div>
        <button type="submit" className="botao" disabled={pendente}>
          Entrar
        </button>
      </form>
    </div>
  );
}
