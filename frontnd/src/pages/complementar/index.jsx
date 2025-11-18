import { useState } from "react";
import './index.scss';

export default function Complementar() {
  const [boletim, setBoletim] = useState(null);
  const [idVitima, setIdVitima] = useState(""); 

  function sairRapido() {
    window.location.href = "https://www.google.com";
  }

  async function consultarBoletim() {
    if (!idVitima) return;
    try {
      const resp = await fetch(`http://localhost:3000/boletim/${idVitima}`);
      if (!resp.ok) {
        alert("Boletim não encontrado");
        return;
      }
      const data = await resp.json();
      setBoletim(data[0]);
    } catch (err) {
      console.error(err);
      alert("Erro ao consultar boletim");
    }
  }

  return (
    <div className="container">
      <div className="logo">
        <img src="image/elas.png" alt="Logo Luz por Elas" />
        <button className="saida" onClick={sairRapido}>saída rápida</button>
      </div>

      <h1>Complementar boletim</h1>

      <label htmlFor="idVitima">ID da Vítima</label>
      <input
        type="number"
        id="idVitima"
        value={idVitima}
        onChange={(e) => setIdVitima(e.target.value)}
      />
      <button onClick={consultarBoletim}>Consultar Boletim</button>

      {boletim && (
        <div className="boletim-info">
          <h2>Boletim encontrado:</h2>
          <p><strong>ID Vítima:</strong> {boletim.id_vitima}</p>
          <p><strong>Protocolo:</strong> {boletim.num_protoc_boletim}/{boletim.ano_protoc_boletim}</p>
          <p><strong>Info:</strong> {boletim.novas_info_agracao}</p>
          <p><strong>Documento:</strong> {boletim.CPF_RG}</p>
        </div>
      )}

      <label htmlFor="protocolo">Número Protocolo do Boletim</label>
      <div className="row">
        <input type="text" id="protocolo" placeholder="" />
        <input type="number" id="ano" placeholder="Ano" />
      </div>

      <label htmlFor="info">Novas Informações da agressão</label>
      <textarea id="info" rows="2"></textarea>

      <label>Documento</label>
      <div className="doc-options">
        <input type="radio" id="cpf" name="doc" value="CPF" />
        <label htmlFor="cpf">CPF</label>
        <input type="radio" id="rg" name="doc" value="RG" />
        <label htmlFor="rg">RG</label>
      </div>

      <label htmlFor="docnum">CPF ou RG</label>
      <input type="text" id="docnum" />

      <label>
        Quer tentar encontrar seu boletim de ocorrência na versão anterior da Delegacia Eletrônica?
      </label>
      <div className="radio-group">
        <label><input type="radio" name="buscar" value="Sim" /> Sim</label>
        <label><input type="radio" name="buscar" value="Não" /> Não</label>
      </div>

      <label>Enviar novas imagens</label>
      <div className="file-upload">📎 Enviar arquivo</div>

      <button className="submit-btn">Enviar Denúncia</button>
    </div>
  );
}
