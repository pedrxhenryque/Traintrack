const Workout = require('../models/Workout');
const User = require('../models/User');

// @desc    Adicionar aluno ao personal por email
// @route   POST /api/personal/alunos
const addAluno = async (req, res) => {
  try {
    const { email } = req.body;

    // Verificar se o usuário existe e é aluno
    const aluno = await User.findOne({ email });
    if (!aluno) {
      return res.status(404).json({ message: 'E-mail não encontrado' });
    }
    if (aluno.role !== 'aluno') {
      return res.status(400).json({ message: 'Este usuário não é um aluno' });
    }
    
    // Verificar se já tem personal
    if (aluno.personal && aluno.personal.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Este aluno já está vinculado a você' });
    }

    // Vincular aluno ao personal logado
    aluno.personal = req.user._id;
    await aluno.save();

    res.json({ message: 'Aluno vinculado com sucesso', aluno });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao adicionar aluno', error: error.message });
  }
};

// @desc    Listar alunos do personal
// @route   GET /api/personal/alunos
const listAlunos = async (req, res) => {
  try {
    const alunos = await User.find({ personal: req.user._id })
      .select('-senha -resetToken -tokenExpiration');

    // Mapear os alunos para incluir a quantidade de treinos
    const alunosStats = await Promise.all(alunos.map(async (aluno) => {
      const countTreinos = await Workout.countDocuments({ user: aluno._id, criadoPor: req.user._id });
      return {
        ...aluno.toObject(),
        treinosCount: countTreinos
      };
    }));

    res.json(alunosStats);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar alunos', error: error.message });
  }
};

// @desc    Detalhar perfil do aluno + treinos atribuídos pelo personal
// @route   GET /api/personal/alunos/:id
const getAlunoDetail = async (req, res) => {
  try {
    const aluno = await User.findById(req.params.id).select('-senha');
    if (!aluno || aluno.personal?.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Aluno não encontrado na sua carteira' });
    }

    // Retorna todos os treinos criados pelo personal para este aluno
    const treinos = await Workout.find({ user: aluno._id, criadoPor: req.user._id }).sort({ createdAt: -1 });

    res.json({ aluno, treinos });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar detalhes do aluno', error: error.message });
  }
};

// @desc    Personal adicionar treino na ficha do aluno
// @route   POST /api/personal/alunos/:id/treinos
const addTreinoAluno = async (req, res) => {
  try {
    const alunoId = req.params.id;
    const { exercicio, carga, reps, series, dia, data, observacao } = req.body;

    const aluno = await User.findById(alunoId);
    if (!aluno || aluno.personal?.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Aluno não encontrado na sua carteira' });
    }

    const workout = await Workout.create({
      user: alunoId,
      criadoPor: req.user._id,
      exercicio,
      carga: carga || 0,
      reps: reps || 0,
      series: series || 0,
      dia,
      data,
      observacao,
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atribuir treino ao aluno', error: error.message });
  }
};

// @desc    Personal deleta um treino da ficha do aluno
// @route   DELETE /api/personal/alunos/:id/treinos/:treinoId
const deleteTreinoAluno = async (req, res) => {
  try {
    const { id, treinoId } = req.params;

    const workout = await Workout.findById(treinoId);
    if (!workout || workout.user.toString() !== id || workout.criadoPor?.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Treino não encontrado ou não autorizado' });
    }

    await Workout.findByIdAndDelete(treinoId);

    res.json({ success: true, message: 'Treino deletado da ficha do aluno' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar treino', error: error.message });
  }
};

module.exports = {
  addAluno,
  listAlunos,
  getAlunoDetail,
  addTreinoAluno,
  deleteTreinoAluno,
};
