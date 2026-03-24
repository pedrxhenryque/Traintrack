const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  addWorkout,
  listWorkouts,
  updateWorkout,
  deleteWorkout,
} = require('../controllers/workoutController');

// Todas as rotas de treino são protegidas
router.post('/', protect, addWorkout);
router.get('/', protect, listWorkouts);
router.put('/:id', protect, updateWorkout);
router.delete('/:id', protect, deleteWorkout);

module.exports = router;
