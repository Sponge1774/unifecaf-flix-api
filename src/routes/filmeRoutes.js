// ROUTES: liga cada rota (verbo + caminho) ao método do Controller.
const express = require('express');
const controller = require('../controllers/filmeController');

const router = express.Router();

router.get('/filme', controller.listarFilmes);
router.get('/filme/:id', controller.buscarFilmePorId);
router.get('/filtro/filme', controller.filtrarFilmes);

module.exports = router;
