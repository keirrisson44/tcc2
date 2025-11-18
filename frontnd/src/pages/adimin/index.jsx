import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.scss';
import axios from "axios";

export default function Adimin() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();


    if (!email || !senha) {
      setMensagem("Preencha todos os campos obrigatórios!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/adimin/login", {
        email,
        senha
      });

      setMensagem(response.data.mensagem);
 
      localStorage.setItem("token", response.data.token);

      navigate("/consultarboletim");

    } catch (err) {
      console.error(err);
      if (err.response && err.response.data.erro) {
        setMensagem(err.response.data.erro);
      } else {
        setMensagem("Erro ao tentar logar!");
      }
    }
  }

  return(
    <div className='Adimin'>
      <img className='logo' src="image/elas.png" alt="Logo" />

      <form className='cadastro' onSubmit={handleLogin}>
        <img className='cadeado' src="image/image 20.png" alt="Cadeado"/>

        <h2>Email</h2>
        <input
          className='inputt1'
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Digite seu email"
        />

        <h3>Senha</h3>
        <input
          className='inputt2'
          type="password"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          placeholder="Digite sua senha"
        />

        <button className='botas' type="submit">Entrar</button>

        {mensagem && <p className="mensagem">{mensagem}</p>}
      </form>
    </div>
  )
}
