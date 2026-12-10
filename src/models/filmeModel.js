// MODEL: único lugar que conversa com o banco de dados.
// Não conhece HTTP (req/res) nem regras de resposta: apenas consulta e devolve dados.
const pool = require('../config/db');

const COLUNAS = 'id, nome, sinopse, duracao, data_lancamento, valor_unitario';

// Lista filmes em páginas, usando a chave primária (paginação por id).
async function listar(limite, aposId) {
  const [linhas] = await pool.query(
    `SELECT ${COLUNAS} FROM filme WHERE id > ? ORDER BY id LIMIT ?`,
    [aposId, limite]
  );
  return linhas;
}

// Busca um filme pelo id. Devolve o objeto ou null.
async function buscarPorId(id) {
  const [linhas] = await pool.query(
    `SELECT ${COLUNAS} FROM filme WHERE id = ?`,
    [id]
  );
  return linhas[0] || null;
}

// Filtra por nome, parte do nome ou sinopse, usando o índice FULLTEXT (ngram).
// O termo vai entre aspas duplas para ser tratado como texto literal.
async function filtrarPorNome(termo, limite) {
  const [linhas] = await pool.query(
    `SELECT ${COLUNAS} FROM filme
     WHERE MATCH(nome, sinopse) AGAINST(? IN BOOLEAN MODE)
     LIMIT ?`,
    [`"${termo}"`, limite]
  );
  return linhas;
}

module.exports = { listar, buscarPorId, filtrarPorNome };
