// A partir de quantas ocorrências graves ainda não resolvidas o painel alerta
export const LIMITE_ALERTA = 3;

// Recebe as ocorrências de UM trecho e devolve o resumo do painel.
// Não guarda nada: só calcula a partir do que recebe.
export function analisarTrecho(ocorrencias) {
  const total = ocorrencias.length;
  const altas = ocorrencias.filter((o) => o.gravidade === "Alta").length;
  const resolvidas = ocorrencias.filter((o) => o.status === "Resolvida").length;
  const altasPendentes = ocorrencias.filter(
    (o) => o.gravidade === "Alta" && o.status !== "Resolvida"
  ).length;

  // Conta quantas vezes cada tipo aparece. Ex.: { Buraco: 2, Vegetação: 1 }
  const contagemPorTipo = {};
  for (const ocorrencia of ocorrencias) {
    contagemPorTipo[ocorrencia.tipo] = (contagemPorTipo[ocorrencia.tipo] || 0) + 1;
  }

  // Procura o tipo com a maior contagem
  let tipoMaisFrequente = null;
  let maiorContagem = 0;
  for (const tipo in contagemPorTipo) {
    if (contagemPorTipo[tipo] > maiorContagem) {
      maiorContagem = contagemPorTipo[tipo];
      tipoMaisFrequente = tipo;
    }
  }

  return {
    total,
    altas,
    resolvidas,
    altasPendentes,
    tipoMaisFrequente,
    vezesTipoMaisFrequente: maiorContagem,
    alerta: altasPendentes >= LIMITE_ALERTA,
  };
}
