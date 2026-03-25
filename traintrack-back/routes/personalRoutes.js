const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  addAluno,
  listAlunos,
  getAlunoDetail,
  addTreinoAluno,
  deleteTreinoAluno,
} = require('../controllers/personalController');

// Middleware para verificar se o usuário logado é personal
const ensurePersonal = (req, res, next) => {
  if (req.user && req.user.role === 'personal') {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado: Apenas para personal trainers' });
  }
};

// Todas as rotas de personal são protegidas e exclusivas para role='personal'
router.use(protect, ensurePersonal);

router.post('/alunos', addAluno);
router.get('/alunos', listAlunos);
router.get('/alunos/:id', getAlunoDetail);
router.post('/alunos/:id/treinos', addTreinoAluno);
router.delete('/alunos/:id/treinos/:treinoId', deleteTreinoAluno);

module.exports = router;
