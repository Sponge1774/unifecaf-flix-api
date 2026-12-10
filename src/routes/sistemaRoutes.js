// ROUTES do sistema: /health (fora do prefixo /v1/controle-filmes).
const express = require('express');
const controller = require('../controllers/sistemaController');

const router = express.Router();

router.get('/', controller.verificarSaude);

module.exports = router;
