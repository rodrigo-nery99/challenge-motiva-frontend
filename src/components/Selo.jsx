// Dicionário: gravidade (com acento) -> classe CSS (sem acento)
const classeGravidade = {
  Baixa: "selo-baixa",
  Média: "selo-media",
  Alta: "selo-alta",
};

function Selo({ gravidade }) {
  return <span className={`selo ${classeGravidade[gravidade]}`}>{gravidade}</span>;
}

export default Selo;