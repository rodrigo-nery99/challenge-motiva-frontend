import FormOcorrencia from "../components/FormOcorrencia";
import ListaOcorrencias from "../components/ListaOcorrencias";

function Ocorrencias({ trecho, ocorrencias, onRegistrar, onMudarStatus }) {
  if (!trecho) {
    return <p className="vazio">Selecione um trecho na aba Trechos.</p>;
  }

  return (
    <section>
      <h2>Ocorrências</h2>
      <p className="trecho-atual">
        {trecho.nome} · {trecho.rodovia} · km {trecho.kmInicial} ao {trecho.kmFinal}
      </p>

      <FormOcorrencia onRegistrar={onRegistrar} />

      <h3 className="titulo-secao">Histórico do trecho</h3>
      <ListaOcorrencias ocorrencias={ocorrencias} onMudarStatus={onMudarStatus} />
    </section>
  );
}

export default Ocorrencias;