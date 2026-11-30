import trechosIniciais from "../data/trechos";
import ocorrenciasIniciais from "../data/ocorrencias";

// Nome da "gaveta" no localStorage onde fica TODO o estado da plataforma
const CHAVE = "motiva-campo";

// Usado quando o navegador ainda não tem nada salvo
const dadosIniciais = {
  trechos: trechosIniciais,
  trechoAtualId: trechosIniciais[0].id,
  ocorrencias: ocorrenciasIniciais,
};

// Lê o objeto salvo. Se não houver nada (ou se estiver corrompido),
// devolve os dados iniciais.
export function carregarDados() {
  try {
    const texto = localStorage.getItem(CHAVE);
    if (texto === null) {
      return dadosIniciais;
    }
    return { ...dadosIniciais, ...JSON.parse(texto) };
  } catch {
    return dadosIniciais;
  }
}

// Grava o objeto inteiro de uma vez, como texto (JSON)
export function salvarDados(dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
  } catch {
    // Navegador sem espaço ou bloqueando o armazenamento: segue sem salvar
  }
}