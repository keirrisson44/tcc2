import { conection } from './conection.js';

export async function inserirVitima(novaVitima) {
  try {

    if (novaVitima.num_residencia && novaVitima.num_residencia > 99999) {
      throw new Error("Número da residência muito grande");
    }
    if (novaVitima.idade && (novaVitima.idade < 0 || novaVitima.idade > 150)) {
      throw new Error("Idade inválida");
    }

    const comando = `
      INSERT INTO vitima (
        nome_completo, telefone_email, CEP_vitima, bairro, rua, 
        num_residencia, complemento, CPF_RG, idade, genero, 
        convive_agressor, qnd_ocorreu
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [resultado] = await conection.execute(comando, [
      novaVitima.nome_completo,
      novaVitima.telefone_email,
      novaVitima.CEP_vitima,
      novaVitima.bairro,
      novaVitima.rua,
      novaVitima.num_residencia,
      novaVitima.complemento,
      novaVitima.CPF_RG,
      novaVitima.idade,
      novaVitima.genero,
      novaVitima.convive_agressor,
      novaVitima.qnd_ocorreu
    ]);

    return { id: resultado.insertId };
  } catch (err) {
    console.error('Erro ao inserir vítima:', err);
    throw err;
  }
}

