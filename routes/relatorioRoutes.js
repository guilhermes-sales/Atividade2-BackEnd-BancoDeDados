const express = require('express');
const router = express.Router();
const relatorioController = require('../controllers/relatorioController');

router.get('/matriculas', relatorioController.listarTodas);
router.get('/matriculas/curso/:nomeCurso', relatorioController.buscarPorCurso);

module.exports = router;