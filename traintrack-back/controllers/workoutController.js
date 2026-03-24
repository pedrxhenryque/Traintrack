const Workout = require('../models/Workout');

// @desc    Adicionar treino
// @route   POST /api/treinos
const addWorkout = async (req, res) => {
  try {
    const { exercicio, carga, reps, series, data, tempoDescanso, tempoExecucao } = req.body;

    const workout = await Workout.create({
      user: req.user._id,
      exercicio,
      carga: carga || 0,
      reps: reps || 0,
      series: series || 0,
      data,
      tempoDescanso: tempoDescanso || 0,
      tempoExecucao: tempoExecucao || 0,
    });

    res.status(201).json({
      id: workout._id,
      exercicio: workout.exercicio,
      carga: workout.carga,
      reps: workout.reps,
      data: workout.data,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao adicionar treino', error: error.message });
  }
};

// @desc    Listar treinos do usuário
// @route   GET /api/treinos
const listWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    const formatted = workouts.map((w) => ({
      id: w._id,
      exercicio: w.exercicio,
      carga: w.carga,
      reps: w.reps,
      data: w.data,
      series: w.series,
      tempoDescanso: w.tempoDescanso,
      tempoExecucao: w.tempoExecucao,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar treinos', error: error.message });
  }
};

// @desc    Atualizar treino
// @route   PUT /api/treinos/:id
const updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({ message: 'Treino não encontrado' });
    }

    if (workout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const { exercicio, carga, reps, series, data, tempoDescanso, tempoExecucao } = req.body;

    if (exercicio !== undefined) workout.exercicio = exercicio;
    if (carga !== undefined) workout.carga = carga;
    if (reps !== undefined) workout.reps = reps;
    if (series !== undefined) workout.series = series;
    if (data !== undefined) workout.data = data;
    if (tempoDescanso !== undefined) workout.tempoDescanso = tempoDescanso;
    if (tempoExecucao !== undefined) workout.tempoExecucao = tempoExecucao;

    const updated = await workout.save();

    res.json({
      id: updated._id,
      exercicio: updated.exercicio,
      carga: updated.carga,
      reps: updated.reps,
      data: updated.data,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar treino', error: error.message });
  }
};

// @desc    Deletar treino
// @route   DELETE /api/treinos/:id
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({ message: 'Treino não encontrado' });
    }

    if (workout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    await Workout.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Treino deletado' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar treino', error: error.message });
  }
};

module.exports = {
  addWorkout,
  listWorkouts,
  updateWorkout,
  deleteWorkout,
};
