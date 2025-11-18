import { conection } from "./conection.js";


export async function buscarAdiminPorEmailESenha(email, senha) {
    const comando = `
        SELECT id_adimin, email 
        FROM Adimin
        WHERE email = ? AND senha = ?;
    `;

    const [rows] = await conection.query(comando, [email, senha]);
    return rows[0]; 
}


export async function cadastrarAdimin(email, senha) {
    const comando = `
        INSERT INTO Adimin (email, senha)
        VALUES (?, ?);
    `;
    const [info] = await conection.query(comando, [email, senha]);
    return info.insertId;
}
