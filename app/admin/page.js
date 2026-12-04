// Página principal do admin — lista de reservas (spec 007, R03/R04).
// Servidor confere a sessão na tabela sessoes pelo cookie grilos_sessao;
// se inválida, mostra "Acesso negado" (spec 008, R05).

import { criarSupabaseAdmin } from "../../lib/supabase/admin";
import { signOut } from "./login/action";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";

const status_permitidos = ["pendente", "confirmada", "cancelada", "compareceu"];
const formato_id = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Formata data ISO para exibição em português (DD/MM/AAAA).
function formatarData(texto) {
  const d = new Date(texto + "T00:00:00");
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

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

export default async function AdminReservas({ searchParams }) {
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

  // Hoje no fuso local (America/Sao_Paulo) para filtrar reservas.
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const hojeISO = hoje.toISOString().slice(0, 10);

  const { data: reservas, error } = await supabase
    .from("reservas")
    .select("*")
    .gte("data_reserva", hojeISO)
    .order("data_reserva")
    .order("horario");

  if (error) {
    return (
      <div className="admin-pagina">
        <h2>Erro</h2>
        <p>Não foi possível carregar as reservas.</p>
      </div>
    );
  }

  // Muda o status de uma reserva.
  async function mudar_status(formulario) {
    "use server";

    // Cada envio cria sua conexao e confere a sessao novamente.
    const cookies_acao = await cookies();
    const conexao = criarSupabaseAdmin({ cookies: cookies_acao });
    if (!(await verificarSessao(conexao))) {
      redirect("/admin/login");
    }

    const reserva_id = formulario.get("reserva_id");
    const novo_status = formulario.get("status");
    if (typeof reserva_id !== "string" || !formato_id.test(reserva_id) || !status_permitidos.includes(novo_status)) {
      redirect("/admin?erro=dados");
    }

    const { error } = await conexao
      .from("reservas")
      .update({ status: novo_status })
      .eq("id", reserva_id)
      .select("id")
      .single();
    if (error) {
      redirect("/admin?erro=atualizacao");
    }

    revalidatePath("/admin");
    redirect("/admin");
  }

  return (
    <div className="admin-pagina">
      <nav className="admin-navegacao" aria-label="Área do dono">
        <Link href="/admin" aria-current="page">Reservas</Link>
        <Link href="/admin/cardapio">Cardápio</Link>
      </nav>
      <div className="admin-cabecalho">
        <h2>Reservas — a partir de hoje</h2>
        <form action={signOut} className="admin-sair">
          <button type="submit" className="botao botao-sair">Sair</button>
        </form>
      </div>

      {parametros?.erro === "dados" && (
        <p className="erro" role="alert">Não foi possível atualizar: reserva ou status inválido.</p>
      )}
      {parametros?.erro === "atualizacao" && (
        <p className="erro" role="alert">Não foi possível atualizar o status. Tente novamente.</p>
      )}

      {reservas && reservas.length === 0 && (
        <p>Não há reservas para hoje ou datas futuras.</p>
      )}

      <div className="admin-tabela-container" role="region" aria-label="Reservas" tabIndex={0}>
        <table className="admin-tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Dia</th>
              <th>Horário</th>
              <th>Pessoas</th>
              <th>Observação</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {(reservas || []).map(function (reserva) {
              return (
                <tr key={reserva.id}>
                  <td>{reserva.nome}</td>
                  <td>{reserva.telefone}</td>
                  <td>{formatarData(reserva.data_reserva)}</td>
                  <td>{reserva.horario}</td>
                  <td>{reserva.pessoas}</td>
                  <td>{reserva.observacao || "—"}</td>
                  <td>
                    <span className={`status status-${reserva.status}`}>
                      {reserva.status}
                    </span>
                  </td>
                  <td>
                    <form action={mudar_status} className="admin-botoes-status">
                      <input type="hidden" name="reserva_id" value={reserva.id} />
                      {status_permitidos.map(function (status) {
                        return (
                          <button
                            key={status}
                            type="submit"
                            name="status"
                            value={status}
                            className={`botao-status ${reserva.status === status ? "ativo" : ""}`}
                          >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </button>
                        );
                      })}
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
