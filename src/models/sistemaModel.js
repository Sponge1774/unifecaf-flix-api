// MODEL do sistema: verifica se o banco de dados responde.
const pool = require('../config/db');

// Executa uma consulta mínima. Lança erro se o banco estiver inacessível.
async function verificarBanco() {
  await pool.query('SELECT 1');
}

module.exports = { verificarBanco };
