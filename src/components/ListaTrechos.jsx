function ListaTrechos({ trechos, trechoAtualId, onSelecionar }) {
  if (trechos.length === 0) {
    return <p className="vazio">Nenhum trecho cadastrado ainda.</p>;
  }

  return (
    <ul className="lista-trechos">
      {trechos.map((trecho) => {
        const selecionado = trecho.id === trechoAtualId;

        return (
          <li key={trecho.id} className={`card item-trecho ${selecionado ? "selecionado" : ""}`}>
            <div>
              <strong>{trecho.nome}</strong>
              <p className="card-local">
                {trecho.rodovia} · km {trecho.kmInicial} ao {trecho.kmFinal}
              </p>
            </div>
            <button
              className="botao-secundario"
              onClick={() => onSelecionar(trecho.id)}
              disabled={selecionado}
            >
              {selecionado ? "Selecionado" : "Selecionar"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default ListaTrechos;