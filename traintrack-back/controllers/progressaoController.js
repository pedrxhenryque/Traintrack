const Workout = require('../models/Workout');

// @desc    Volume total por dia da semana
// @route   GET /api/progressao/volume-total
const getVolumeTotal = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id });

    const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const volumeByDay = {};
    dias.forEach((d) => (volumeByDay[d] = 0));

    workouts.forEach((w) => {
      let dayName;
      if (w.data) {
        const dayIndex = new Date(w.data).getUTCDay();
        if (!isNaN(dayIndex)) dayName = dias[dayIndex];
      } else if (w.dia) {
        const mapDia = { 'Domingo': 'Dom', 'Segunda': 'Seg', 'Terça': 'Ter', 'Quarta': 'Qua', 'Quinta': 'Qui', 'Sexta': 'Sex', 'Sábado': 'Sáb' };
        dayName = mapDia[w.dia] || 'Seg';
      }

      if (dayName && volumeByDay[dayName] !== undefined) {
        volumeByDay[dayName] += (w.carga || 0) * (w.reps || 0) * (w.series || 1);
      }
    });

    const result = dias.map((dia) => ({ dia, volume: volumeByDay[dia] }));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar volume', error: error.message });
  }
};

// @desc    Progresso de carga por exercício
// @route   GET /api/progressao/progresso-carga?ex=NomeExercicio
const getProgressoCarga = async (req, res) => {
  try {
    const exercicio = req.query.ex || req.query.exercicio;

    if (!exercicio) {
      return res.status(400).json({ message: 'Parâmetro "ex" é obrigatório' });
    }

    const workouts = await Workout.find({
      user: req.user._id,
      exercicio,
    }).sort({ data: 1 });

    const result = workouts.map((w, i) => ({
      semana: `Semana ${i + 1}`,
      carga: w.carga || 0,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar progresso', error: error.message });
  }
};

// @desc    Exercícios únicos do usuário
// @route   GET /api/progressao/exercicios-unicos
const getExerciciosUnicos = async (req, res) => {
  try {
    const exercicios = await Workout.distinct('exercicio', { user: req.user._id });
    res.json(exercicios);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar exercícios', error: error.message });
  }
};

module.exports = {
  getVolumeTotal,
  getProgressoCarga,
  getExerciciosUnicos,
};
