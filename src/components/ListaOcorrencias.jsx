import { useState } from "react";
import Selo from "./Selo";
import { TIPOS, GRAVIDADES, STATUS } from "../data/opcoes";
import { formatarData } from "../utils/formatarData";

function ListaOcorrencias({ ocorrencias, onMudarStatus }) {
  // O filtro só interessa a esta lista, então o estado dele fica aqui (não no App)
  const [filtroGravidade, setFiltroGravidade] = useState("Todas");
  const [filtroTipo, setFiltroTipo] = useState("Todos");

  const visiveis = ocorrencias.filter(
    (o) =>
      (filtroGravidade === "Todas" || o.gravidade === filtroGravidade) &&
      (filtroTipo === "Todos" || o.tipo === filtroTipo)
  );

  // Mensagem de estado vazio: uma para "não tem nada", outra para "o filtro escondeu tudo"
  let mensagemVazia = "";
  if (ocorrencias.length === 0) {
    mensagemVazia = "Nenhuma ocorrência registrada neste trecho.";
  } else if (visiveis.length === 0) {
    mensagemVazia = "Nenhuma ocorrência com esses filtros.";
  }

  return (
    <div>
      <div className="filtros">
        <label>
          Gravidade
          <select value={filtroGravidade} onChange={(e) => setFiltroGravidade(e.target.value)}>
            <option value="Todas">Todas</option>
            {GRAVIDADES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Tipo
          <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
            <option value="Todos">Todos</option>
            {TIPOS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      {mensagemVazia && <p className="vazio">{mensagemVazia}</p>}

      <ul className="lista-ocorrencias">
        {visiveis.map((o) => (
          <li key={o.id} className={`card ${o.status === "Resolvida" ? "resolvida" : ""}`}>
            <div className="card-topo">
              <strong>{o.tipo}</strong>
              <Selo gravidade={o.gravidade} />
            </div>
            <p>{o.descricao}</p>
            <div className="card-rodape">
              <small>{formatarData(o.data)}</small>
              <select
                className="select-status"
                value={o.status}
                onChange={(e) => onMudarStatus(o.id, e.target.value)}
                aria-label="Status da ocorrência"
              >
                {STATUS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaOcorrencias;