import { useState } from "react";

const formVazio = { rodovia: "", nome: "", kmInicial: "", kmFinal: "" };

function FormTrecho({ onAdicionar }) {
  // Formulário controlado: o valor de cada campo vive no estado
  const [form, setForm] = useState(formVazio);
  const [erro, setErro] = useState("");

  // Uma função só para todos os campos: usa o "name" do input como chave
  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setForm({ ...form, [name]: value });
  }

  function enviar(evento) {
    evento.preventDefault(); // impede o navegador de recarregar a página

    const kmInicial = Number(form.kmInicial);
    const kmFinal = Number(form.kmFinal);

    if (kmFinal <= kmInicial) {
      setErro("O km final precisa ser maior que o km inicial.");
      return;
    }

    onAdicionar({
      rodovia: form.rodovia.trim().toUpperCase(),
      nome: form.nome.trim(),
      kmInicial,
      kmFinal,
    });

    setForm(formVazio);
    setErro("");
  }

  return (
    <form className="card formulario" onSubmit={enviar}>
      <h3>Novo trecho</h3>

      <div className="linha">
        <label>
          Rodovia
          <input name="rodovia" value={form.rodovia} onChange={atualizarCampo} placeholder="Ex.: SP-280" required />
        </label>
        <label>
          Nome do trecho
          <input name="nome" value={form.nome} onChange={atualizarCampo} placeholder="Ex.: Trecho Barueri" required />
        </label>
      </div>

      <div className="linha">
        <label>
          Km inicial
          <input name="kmInicial" type="number" min="0" step="0.1" value={form.kmInicial} onChange={atualizarCampo} required />
        </label>
        <label>
          Km final
          <input name="kmFinal" type="number" min="0" step="0.1" value={form.kmFinal} onChange={atualizarCampo} required />
        </label>
      </div>

      {erro && <p className="erro">{erro}</p>}

      <button type="submit" className="botao">Cadastrar trecho</button>
    </form>
  );
}

export default FormTrecho;