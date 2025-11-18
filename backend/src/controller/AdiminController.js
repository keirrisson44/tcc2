import { Router } from "express";
import * as repo from "../repository/AdiminRepository.js";
import jwt from "jsonwebtoken";

const router = Router();
const SECRET_KEY = "SUA_CHAVE_SECRETA"; 


router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    const admin = await repo.buscarAdiminPorEmailESenha(email, senha);
    if (!admin)
      return res.status(401).send({ erro: "Email ou senha inválidos" });

    const token = jwt.sign(
      { id: admin.id_adimin, email: admin.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.send({ mensagem: "Login realizado com sucesso", token });
  } catch (err) {
    console.error("ERRO LOGIN:", err);
    res.status(500).send({ erro: "Erro ao autenticar administrador" });
  }
});


router.post("/cadastrar", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha)
      return res.status(400).send({ erro: "Preencha todos os campos" });

    const id = await repo.cadastrarAdimin(email, senha);

    res.send({
      mensagem: "Administrador cadastrado com sucesso!",
      id: id
    });

  } catch (err) {
    console.error("ERRO CADASTRO:", err);
    res.status(500).send({ erro: "Erro ao cadastrar administrador" });
  }
});

export default router;
