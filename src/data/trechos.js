// Trechos usados na PRIMEIRA vez que a plataforma abre (localStorage vazio).
// Depois disso, os trechos vivem no estado do App e são salvos no navegador.
const trechos = [
  { id: "t1", rodovia: "SP-280", nome: "Trecho Barueri", kmInicial: 40, kmFinal: 45 },
  { id: "t2", rodovia: "SP-280", nome: "Trecho Itapevi", kmInicial: 45, kmFinal: 52 },
  { id: "t3", rodovia: "SP-280", nome: "Trecho Araçariguama", kmInicial: 52, kmFinal: 58 },
  { id: "t4", rodovia: "SP-280", nome: "Trecho São Roque", kmInicial: 58, kmFinal: 66 },
  { id: "t5", rodovia: "SP-280", nome: "Trecho Mairinque", kmInicial: 66, kmFinal: 74 },
];

export default trechos;