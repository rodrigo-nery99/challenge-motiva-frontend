import { useState } from "react";
import { TIPOS, GRAVIDADES } from "../data/opcoes";

const formVazio = { tipo: "Vegetação", descricao: "", gravidade: "Média" };

function FormOcorrencia({ onRegistrar }) {
  const [form, setForm] = useState(formVazio);
  const [erro, setErro] = useState("");

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setForm({ ...form, [name]: value });
  }

  function enviar(evento) {
    evento.preventDefault();

    if (form.descricao.trim() === "") {
      setErro("Descreva a ocorrência.");
      return;
    }

    // O App completa com id, trechoId, data e status
    onRegistrar({ ...form, descricao: form.descricao.trim() });

    setForm(formVazio);
    setErro("");
  }

  return (
    <form className="card formulario" onSubmit={enviar}>
      <h3>Registrar ocorrência</h3>

      <div className="linha">
        <label>
          Tipo
          <select name="tipo" value={form.tipo} onChange={atualizarCampo}>
            {TIPOS.map((tipo) => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
        </label>
        <label>
          Gravidade
          <select name="gravidade" value={form.gravidade} onChange={atualizarCampo}>
            {GRAVIDADES.map((gravidade) => (
              <option key={gravidade} value={gravidade}>{gravidade}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Descrição
        <textarea
          name="descricao"
          value={form.descricao}
          onChange={atualizarCampo}
          rows="3"
          placeholder="Ex.: Buraco na faixa 2 sentido capital, km 55."
        />
      </label>

      {erro && <p className="erro">{erro}</p>}

      <button type="submit" className="botao">Registrar ocorrência</button>
    </form>
  );
}

export default FormOcorrencia;