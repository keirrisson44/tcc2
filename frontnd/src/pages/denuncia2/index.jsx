import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "./index.scss";

export default function Denuncia2() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    idade: "",
    cpf: "",
    contato: "",
    cep: "",
    bairro: "",
    rua: "",
    numero: "",
    descricao: "",
    data: "",
  });

  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErros({ ...erros, [name]: "" });
  }

  function validarCampos() {
    const novosErros = {};
    if (!form.nome.trim()) novosErros.nome = "Digite o nome completo.";
    if (!form.idade.trim()) novosErros.idade = "Informe a idade.";
    if (!form.cpf.trim()) novosErros.cpf = "Informe o CPF ou RG.";
    if (!form.cep.trim()) novosErros.cep = "Digite o CEP.";
    if (!form.bairro.trim()) novosErros.bairro = "Informe o bairro.";
    if (!form.rua.trim()) novosErros.rua = "Informe a rua.";
    if (!form.numero.trim()) novosErros.numero = "Informe o número da residência.";
    if (!form.descricao.trim()) novosErros.descricao = "Descreva o ocorrido.";
    if (!form.data.trim()) novosErros.data = "Informe a data do ocorrido.";
    return novosErros;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const errosValidados = validarCampos();
    if (Object.keys(errosValidados).length > 0) {
      setErros(errosValidados);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setMensagem("Você precisa estar logado para enviar uma denúncia.");
        return;
      }

      // Monta o objeto com os tipos corretos
      const novaVitima = {
        nome_completo: form.nome,
        telefone_email: form.contato || null,
        CEP_vitima: form.cep,
        bairro: form.bairro,
        rua: form.rua,
        num_residencia: parseInt(form.numero, 10),
        complemento: null,
        CPF_RG: form.cpf,
        idade: parseInt(form.idade, 10),
        genero: null,
        convive_agressor: null,
        qnd_ocorreu: form.data,
      };

      const resposta = await api.post("/vitima/adicionar", novaVitima, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // ✅ Usa o ID retornado pelo backend
      const idDenuncia = resposta.data.id;
      console.log("ID gerado:", idDenuncia);

      setMensagem("Denúncia registrada com sucesso!");

      navigate("/denunciaEnviada", {
        state: { protocolo: idDenuncia, bairro: form.bairro },
      });

    } catch (err) {
      console.error("Erro ao enviar denúncia:", err);
      if (err.response && err.response.data?.erro) {
        setMensagem(err.response.data.erro);
      } else {
        setMensagem("Erro ao enviar denúncia. Tente novamente.");
      }
    }
  }

  function sairRapido() {
    window.location.href = "https://www.google.com";
  }

  return (
    <div className="denuncia2">
      <div className="logo">
        <img src="image/elas.png" alt="Logo Luz por Elas" />
        <button className="saida" onClick={sairRapido}>
          saída rápida
        </button>
      </div>

      <h1 className="ww">Registro de Violência Doméstica Contra a Mulher</h1>

      <p>
        A violência doméstica ocorre quando a mulher é vítima de qualquer ato ou
        omissão que cause morte, lesão, sofrimento físico, sexual, psicológico ou
        dano moral e patrimonial.
      </p>

      <h3 className="we">Dados da vítima</h3>

      <form onSubmit={handleSubmit}>
        <div className="denunciaa">
          <div className="dados-da-vitima">
            <h3>Nome completo</h3>
            <input
              className="oii"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
            />
            {erros.nome && <p className="erro">{erros.nome}</p>}

            <h3>Idade</h3>
            <input
              className="oii"
              type="number"
              name="idade"
              value={form.idade}
              onChange={handleChange}
            />
            {erros.idade && <p className="erro">{erros.idade}</p>}

            <h3>CPF ou RG</h3>
            <input
              className="oii"
              type="text"
              name="cpf"
              value={form.cpf}
              onChange={handleChange}
            />
            {erros.cpf && <p className="erro">{erros.cpf}</p>}

            <h3>Telefone ou e-mail (opcional)</h3>
            <input
              className="oii"
              type="text"
              name="contato"
              value={form.contato}
              onChange={handleChange}
            />
          </div>

          <div className="Endereco">
            <h3>CEP</h3>
            <input
              className="oii"
              type="text"
              name="cep"
              value={form.cep}
              onChange={handleChange}
            />
            {erros.cep && <p className="erro">{erros.cep}</p>}

            <h3>Bairro</h3>
            <input
              className="oii"
              type="text"
              name="bairro"
              value={form.bairro}
              onChange={handleChange}
            />
            {erros.bairro && <p className="erro">{erros.bairro}</p>}

            <h3>Rua</h3>
            <input
              className="oii"
              type="text"
              name="rua"
              value={form.rua}
              onChange={handleChange}
            />
            {erros.rua && <p className="erro">{erros.rua}</p>}

            <h3>Número da residência</h3>
            <input
              className="oii"
              type="number"
              name="numero"
              value={form.numero}
              onChange={handleChange}
            />
            {erros.numero && <p className="erro">{erros.numero}</p>}
          </div>

          <div className="detalhes-do-ocorrido">
            <h3 className="h33">Detalhes da ocorrência</h3>

            <h3>Descrição do ocorrido:</h3>
            <input
              className="oii"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
            />
            {erros.descricao && <p className="erro">{erros.descricao}</p>}

            <h3>Quando aconteceu?</h3>
            <input
              className="oii"
              type="date"
              name="data"
              value={form.data}
              onChange={handleChange}
            />
            {erros.data && <p className="erro">{erros.data}</p>}

            <button type="submit" className="submit-btn">
              Enviar Denúncia
            </button>

            {mensagem && <p className="mensagem">{mensagem}</p>}
          </div>
        </div>
      </form>
    </div>
  );
}
