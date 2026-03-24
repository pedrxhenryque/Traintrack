const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getVolumeTotal,
  getProgressoCarga,
  getExerciciosUnicos,
} = require('../controllers/progressaoController');

// Todas as rotas de progressão são protegidas
router.get('/volume-total', protect, getVolumeTotal);
router.get('/progresso-carga', protect, getProgressoCarga);
router.get('/exercicios-unicos', protect, getExerciciosUnicos);

module.exports = router;
