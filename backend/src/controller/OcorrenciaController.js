import * as repo from "../repository/OcorrenciaRepository.js";
import { Consultarboletim } from "../repository/OcorrenciaRepository.js";


import multer from 'multer';
import { Router } from "express";
import { getAuthentication } from "../utils/jwt.js";

const endpoints = Router();
const autenticador = getAuthentication();



endpoints.get("/boletim/:id", async (req, resp) => {
  try {
    const { id } = req.params;

    const boletim = await Consultarboletim(id);

    if (!boletim || boletim.length === 0) {
      return resp.status(404).send({ erro: "Nenhum boletim encontrado para essa vítima." });
    }

    resp.send(boletim);
  } catch (err) {
    console.log(err);
    resp.status(500).send({ erro: "Erro ao consultar boletim." });
  }
});



const upload = multer({ dest: "public/storage" });

endpoints.put('/boletim/:id/imagem', autenticador, upload.single('img'), async (req, resp) => {
  try {
    let caminho = req.file.path;
    let id = req.params.id;

    await repo.alterarImagem(id, caminho);

    resp.send({ mensagem: "Imagem atualizada com sucesso!" });

  } catch (err) {
    console.log(err);
    resp.status(500).send({ erro: "Erro ao enviar imagem." });
  }
});

export default endpoints;
