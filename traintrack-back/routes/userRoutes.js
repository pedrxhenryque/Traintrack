const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  register,
  login,
  getProfile,
  updateProfile,
  deleteAccount,
  forgotPassword,
  resetPassword,
  getMeuPersonal,
} = require('../controllers/userController');

// Rotas públicas
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// Rotas protegidas
router.get('/me', protect, getProfile);
router.get('/meu-personal', protect, getMeuPersonal);
router.put('/update', protect, updateProfile);
router.delete('/delete', protect, deleteAccount);

module.exports = router;
