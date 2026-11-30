import PainelTrecho from "../components/PainelTrecho";

function Painel({ trecho, ocorrencias }) {
  if (!trecho) {
    return <p className="vazio">Selecione um trecho na aba Trechos.</p>;
  }

  return (
    <section>
      <h2>Painel do trecho</h2>
      <p className="trecho-atual">
        {trecho.nome} · {trecho.rodovia} · km {trecho.kmInicial} ao {trecho.kmFinal}
      </p>

      <PainelTrecho ocorrencias={ocorrencias} />
    </section>
  );
}

export default Painel;