// Página do admin — cardápio com botão "acabou" (spec 007, R05/RN06).
// Servidor confere a sessão na tabela sessoes pelo cookie grilos_sessao;
// se inválida, mostra "Acesso negado" (spec 008, R05).

import { criarSupabaseAdmin } from "../../../lib/supabase/admin";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";

const formato_id = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Verifica se há uma sessão válida na tabela sessoes.
async function verificarSessao(supabase) {
  const cookieStore = await cookies();
  const codigo = cookieStore.get("grilos_sessao")?.value;
  if (!codigo) return null;
  const agora = new Date().toISOString();
  const { data } = await supabase
    .from("sessoes")
    .select("usuario_id")
    .eq("codigo", codigo)
    .gt("expira_em", agora)
    .single();
  return data;
}

export default async function AdminCardapio({ searchParams }) {
  const parametros = await searchParams;
  const cookieStore = await cookies();
  const supabase = criarSupabaseAdmin({ cookies: cookieStore });

  const sessao = await verificarSessao(supabase);
  if (!sessao) {
    return (
      <div className="admin-pagina">
        <h2>Acesso negado</h2>
        <p>Você não tem permissão para acessar a área do dono.</p>
      </div>
    );
  }

  const { data: pratos, error } = await supabase
    .from("pratos")
    .select("*, categorias(nome)")
    .order("nome");

  if (error) {
    return (
      <div className="admin-pagina">
        <h2>Erro</h2>
        <p>Não foi possível carregar o cardápio.</p>
      </div>
    );
  }

  // Liga/desliga o "acabou" de um prato.
  async function mudar_disponibilidade(formulario) {
    "use server";

    const cookies_acao = await cookies();
    const conexao = criarSupabaseAdmin({ cookies: cookies_acao });
    if (!(await verificarSessao(conexao))) {
      redirect("/admin/login");
    }

    const prato_id = formulario.get("prato_id");
    const acabou = formulario.get("acabou");
    if (typeof prato_id !== "string" || !formato_id.test(prato_id) || !["true", "false"].includes(acabou)) {
      redirect("/admin/cardapio?erro=dados");
    }

    const { error } = await conexao
      .from("pratos")
      .update({ acabou: acabou === "true" })
      .eq("id", prato_id)
      .select("id")
      .single();
    if (error) {
      redirect("/admin/cardapio?erro=atualizacao");
    }

    revalidatePath("/admin/cardapio");
    revalidatePath("/");
    redirect("/admin/cardapio");
  }

  return (
    <div className="admin-pagina">
      <nav className="admin-navegacao" aria-label="Área do dono">
        <Link href="/admin">Reservas</Link>
        <Link href="/admin/cardapio" aria-current="page">Cardápio</Link>
      </nav>
      <div className="admin-cabecalho">
        <h2>Cardápio — marcar pratos esgotados</h2>
      </div>

      {parametros?.erro === "dados" && (
        <p className="erro" role="alert">Não foi possível atualizar: prato ou disponibilidade inválida.</p>
      )}
      {parametros?.erro === "atualizacao" && (
        <p className="erro" role="alert">Não foi possível atualizar o prato. Tente novamente.</p>
      )}

      {(pratos || []).map(function (prato) {
        const categoriaNome = prato.categorias?.nome || "—";
        return (
          <div key={prato.id} className="admin-prato">
            <div className="admin-prato-info">
              <strong>{prato.nome}</strong>
              <span className="admin-prato-categoria">{categoriaNome}</span>
              <span className="admin-prato-preco">R$ {Number(prato.preco).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <form action={mudar_disponibilidade} className="admin-prato-acabou">
              <input type="hidden" name="prato_id" value={prato.id} />
              <input type="hidden" name="acabou" value={String(!prato.acabou)} />
              <button
                type="submit"
                aria-label={`Marcar ${prato.nome} como ${prato.acabou ? "disponível" : "esgotado"}`}
                className={`botao-acabou ${prato.acabou ? "ativo" : ""}`}
              >
                {prato.acabou ? "Está disponível" : "Acabou hoje"}
              </button>
            </form>
          </div>
        );
      })}
    </div>
  );
}
