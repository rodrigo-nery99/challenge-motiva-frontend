import FormTrecho from "../components/FormTrecho";
import ListaTrechos from "../components/ListaTrechos";

function Trechos({ trechos, trechoAtualId, onAdicionar, onSelecionar }) {
  return (
    <section>
      <h2>Trechos</h2>
      <FormTrecho onAdicionar={onAdicionar} />

      <h3 className="titulo-secao">Trechos cadastrados</h3>
      <ListaTrechos trechos={trechos} trechoAtualId={trechoAtualId} onSelecionar={onSelecionar} />
    </section>
  );
}

export default Trechos;