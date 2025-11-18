import './index.scss';
import { useState, useEffect } from "react";

export default function Consultar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [protocolo, setProtocolo] = useState("");
  const [boletim, setBoletim] = useState(null);
  const [erro, setErro] = useState("");

  const toggleMenu = () => setMenuAberto(!menuAberto);

  useEffect(() => {
    const fecharMenuSeClicarFora = (event) => {
      const menu = document.getElementById("menu");
      const button = document.querySelector(".menu-btn");
      if (!button.contains(event.target) && !menu.contains(event.target)) {
        setMenuAberto(false);
      }
    };

    document.addEventListener("click", fecharMenuSeClicarFora);
    return () => document.removeEventListener("click", fecharMenuSeClicarFora);
  }, []);

  async function consultarBoletim() {
    try {
      setErro("");
      setBoletim(null);

      if (!protocolo) {
        setErro("Digite o ID da vítima.");
        return;
      }

      const url = `http://localhost:5000/ocorrencia/boletim/${protocolo}`;
      const resp = await fetch(url);

      if (!resp.ok) {
        setErro("Boletim não encontrado.");
        return;
      }

      const data = await resp.json();
      setBoletim(data[0]); 
    } catch (err) {
      console.error(err);
      setErro("Erro ao conectar com o servidor.");
    }
  }

  return (
    <div className='Consultar'>
      <header>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src="image/elas.png" alt="Logo" />
        </div>

        <div className="menu-container">
          <button className="menu-btn" onClick={toggleMenu}>
            ☰ Menu
          </button>
          <div className={`menu ${menuAberto ? "show" : ""}`} id="menu">
            <a href="#">Instituições</a>
            <a href="#">Relatório</a>
          </div>
        </div>
      </header>

      <div className="filtros">
        <input
          type="text"
          placeholder="Digite o ID da vítima"
          value={protocolo}
          onChange={e => setProtocolo(e.target.value)}
        />
        <button onClick={consultarBoletim}>Consultar</button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {boletim && (
        <section className="tabela">
          <h3>Resultado encontrado</h3>
          <table>
            <thead>
              <tr>
                <th>ID Vítima</th>
                <th>Protocolo</th>
                <th>Ano</th>
                <th>CPF/RG</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{boletim.id_vitima}</td>
                <td>{boletim.num_protoc_boletim}</td>
                <td>{boletim.ano_protoc_boletim}</td>
                <td>{boletim.CPF_RG}</td>
                <td>
                  <button className="btn">Ver detalhes</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
