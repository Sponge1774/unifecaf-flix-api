// CONTROLLER: valida a entrada, chama o Model e decide o status HTTP da resposta.
const filmeModel = require('../models/filmeModel');

const LIMITE_PADRAO = 50;
const LIMITE_MAXIMO = 100;
const TERMO_MINIMO = 2;   // tamanho do ngram do índice FULLTEXT
const TERMO_MAXIMO = 100;

// Converte um texto em inteiro positivo; devolve null se for inválido.
function inteiroPositivo(valor) {
  return /^[1-9]\d{0,9}$/.test(String(valor)) ? Number(valor) : null;
}

// GET /v1/controle-filmes/filme?limite=50&apos_id=0
async function listarFilmes(req, res, next) {
  try {
    const limite = req.query.limite === undefined ? LIMITE_PADRAO : inteiroPositivo(req.query.limite);
    if (limite === null || limite > LIMITE_MAXIMO) {
      return res.status(400).json({ erro: `O parâmetro limite deve ser um inteiro entre 1 e ${LIMITE_MAXIMO}.` });
    }

    let aposId = 0;
    if (req.query.apos_id !== undefined) {
      aposId = /^\d{1,10}$/.test(req.query.apos_id) ? Number(req.query.apos_id) : null;
      if (aposId === null) {
        return res.status(400).json({ erro: 'O parâmetro apos_id deve ser um inteiro maior ou igual a zero.' });
      }
    }

    const filmes = await filmeModel.listar(limite, aposId);
    const proximo = filmes.length === limite ? filmes[filmes.length - 1].id : null;
    return res.status(200).json({ total: filmes.length, proximo_apos_id: proximo, filmes });
  } catch (erro) {
    next(erro);
  }
}

// GET /v1/controle-filmes/filme/:id
async function buscarFilmePorId(req, res, next) {
  try {
    const id = inteiroPositivo(req.params.id);
    if (id === null) {
      return res.status(400).json({ erro: 'O id deve ser um número inteiro positivo.' });
    }

    const filme = await filmeModel.buscarPorId(id);
    if (!filme) {
      return res.status(404).json({ erro: `Filme com id ${id} não encontrado.` });
    }
    return res.status(200).json({ filme });
  } catch (erro) {
    next(erro);
  }
}

// GET /v1/controle-filmes/filtro/filme?nome=xxx
async function filtrarFilmes(req, res, next) {
  try {
    const bruto = req.query.nome;
    if (typeof bruto !== 'string' || bruto.trim() === '') {
      return res.status(400).json({ erro: 'O parâmetro nome é obrigatório.' });
    }

    // Remove aspas e @ para que o termo não escape do texto literal da busca.
    const termo = bruto.replace(/["@\\]/g, '').trim();
    if (termo.length < TERMO_MINIMO || termo.length > TERMO_MAXIMO) {
      return res.status(400).json({ erro: `O termo de busca deve ter entre ${TERMO_MINIMO} e ${TERMO_MAXIMO} caracteres.` });
    }

    const filmes = await filmeModel.filtrarPorNome(termo, LIMITE_MAXIMO);
    if (filmes.length === 0) {
      return res.status(404).json({ erro: `Nenhum filme encontrado para "${termo}".` });
    }
    return res.status(200).json({ total: filmes.length, filmes });
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listarFilmes, buscarFilmePorId, filtrarFilmes };
