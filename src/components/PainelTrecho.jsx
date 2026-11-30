import { analisarTrecho, LIMITE_ALERTA } from "../utils/analisarTrecho";

function PainelTrecho({ ocorrencias }) {
  const resumo = analisarTrecho(ocorrencias);

  if (resumo.total === 0) {
    return <p className="vazio">Ainda não há ocorrências neste trecho para resumir.</p>;
  }

  return (
    <div>
      {resumo.alerta && (
        <div className="alerta">
          ⚠️ {resumo.altasPendentes} ocorrências de gravidade alta sem resolução neste trecho
          (limite: {LIMITE_ALERTA}). Priorize o atendimento.
        </div>
      )}

      <div className="indicadores">
        <div className="card indicador">
          <span>Total de ocorrências</span>
          <strong>{resumo.total}</strong>
        </div>
        <div className="card indicador">
          <span>Gravidade alta</span>
          <strong>{resumo.altas}</strong>
        </div>
        <div className="card indicador">
          <span>Resolvidas</span>
          <strong>{resumo.resolvidas}</strong>
        </div>
        <div className="card indicador">
          <span>Tipo mais frequente</span>
          <strong>{resumo.tipoMaisFrequente}</strong>
          <small>{resumo.vezesTipoMaisFrequente} registro(s)</small>
        </div>
      </div>
    </div>
  );
}

export default PainelTrecho;
