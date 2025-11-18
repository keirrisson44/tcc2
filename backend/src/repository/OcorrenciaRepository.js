import { conection } from "./conection.js";

export async function Consultarboletim(id) {
    const comando = `
       SELECT 
         id_vitima,
         num_protoc_boletim,
         novas_info_agracao,
         ano_protoc_boletim,
         CPF_RG,
         enc_boletim
       FROM boletim
       WHERE id_vitima = ?;
    `;
  
    const [registros] = await conection.query(comando, [id]);
    return registros;
}



export async function alterarImagem(id, caminho) {
    const comando = `
      UPDATE boletim
         SET img_boletim = ?
       WHERE id_boletim = ?
    `
  
    const [info] = await conection.query(comando, [caminho, id])
  }