const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    exercicio: {
      type: String,
      required: [true, 'Nome do exercício é obrigatório'],
    },
    carga: {
      type: Number,
      default: 0,
    },
    reps: {
      type: Number,
      default: 0,
    },
    series: {
      type: Number,
      default: 0,
    },
    data: {
      type: String,
      required: [true, 'Data é obrigatória'],
    },
    tempoDescanso: {
      type: Number,
      default: 0,
    },
    tempoExecucao: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Workout', workoutSchema);
