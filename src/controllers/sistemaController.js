// CONTROLLER do sistema: verificação de saúde (health check).
// Responde 200 se a API e o banco estão no ar e 503 se o banco não responde.
const sistemaModel = require('../models/sistemaModel');

async function verificarSaude(req, res) {
  try {
    await sistemaModel.verificarBanco();
    return res.status(200).json({ status: 'ok', banco: 'ok' });
  } catch (erro) {
    console.error(erro);
    return res.status(503).json({ status: 'indisponivel', banco: 'falha' });
  }
}

module.exports = { verificarSaude };
