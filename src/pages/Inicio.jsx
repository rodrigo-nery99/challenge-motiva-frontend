function Inicio({ onTrocarTela }) {
  return (
    <section>
      <div className="card destaque">
        <h2>Bem-vindo ao Motiva Campo</h2>

        <p>
          Durante a inspeção da rodovia, o profissional de campo precisa
          registrar ocorrências como vegetação alta, buracos e sinalização
          danificada sem perder tempo ao lado do tráfego.
        </p>

        <p>
          Aqui ele cadastra os trechos que acompanha, registra o que encontrou,
          atualiza o andamento de cada ocorrência e vê um resumo de cada trecho.
        </p>
      </div>

      <h3 className="titulo-secao">Acesso rápido</h3>
      <div className="lista atalhos">
        <button className="card atalho" onClick={() => onTrocarTela("trechos")}>
          <span className="atalho-icone">🛣️</span>
          <strong>Trechos</strong>
          <span>Cadastre e escolha o trecho em que está trabalhando.</span>
        </button>

        <button className="card atalho" onClick={() => onTrocarTela("ocorrencias")}>
          <span className="atalho-icone">📝</span>
          <strong>Ocorrências</strong>
          <span>Registre, filtre e atualize as ocorrências do trecho.</span>
        </button>

        <button className="card atalho" onClick={() => onTrocarTela("painel")}>
          <span className="atalho-icone">📊</span>
          <strong>Painel</strong>
          <span>Veja o resumo e os alertas do trecho atual.</span>
        </button>
      </div>
    </section>
  );
}

export default Inicio;