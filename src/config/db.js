// Configuração da conexão com o MySQL (pool de conexões reutilizáveis).
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'unifecaf_flix',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,   // devolve DATE/TIME como texto (AAAA-MM-DD), sem conversão de fuso
  decimalNumbers: true // devolve DECIMAL como número (19.9), e não como texto ("19.90")
});

module.exports = pool;
