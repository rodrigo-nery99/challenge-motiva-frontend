const abas = [
  { id: "inicio", rotulo: "Início" },
  { id: "trechos", rotulo: "Trechos" },
  { id: "ocorrencias", rotulo: "Ocorrências" },
  { id: "painel", rotulo: "Painel" },
];

function Nav({ telaAtual, onTrocarTela }) {
  return (
    <nav className="nav">
      {abas.map((aba) => (
        <button
          key={aba.id}
          className={telaAtual === aba.id ? "ativo" : ""}
          onClick={() => onTrocarTela(aba.id)}
        >
          {aba.rotulo}
        </button>
      ))}
    </nav>
  );
}

export default Nav;