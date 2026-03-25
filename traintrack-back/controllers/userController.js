const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

// Gerar JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

// @desc    Registrar usuário
// @route   POST /api/users/register
const register = async (req, res) => {
  try {
    const { nome, email, senha, role, peso, altura, idade,
            especialidade, cref, experiencia, telefone } = req.body;

    // Verificar se já existe
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Email já cadastrado' });
    }

    const userData = { nome, email, senha, role: role || 'aluno' };

    if (role === 'aluno') {
      userData.peso = peso || 0;
      userData.altura = altura || 0;
      userData.idade = idade || 0;
    } else if (role === 'personal') {
      userData.especialidade = especialidade || '';
      userData.cref = cref || '';
      userData.experiencia = experiencia || '';
      userData.telefone = telefone || '';
    }

    const user = await User.create(userData);

    res.status(201).json({
      _id: user._id,
      nome: user.nome,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao registrar', error: error.message });
  }
};

// @desc    Login
// @route   POST /api/users/login
const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email ou senha inválidos' });
    }

    const isMatch = await user.comparePassword(senha);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou senha inválidos' });
    }

    res.json({
      _id: user._id,
      nome: user.nome,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao fazer login', error: error.message });
  }
};

// @desc    Buscar perfil do usuário logado
// @route   GET /api/users/me
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-senha');
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar perfil', error: error.message });
  }
};

// @desc    Detalhes do personal vinculado ao aluno
// @route   GET /api/users/meu-personal
const getMeuPersonal = async (req, res) => {
  try {
    const aluno = await User.findById(req.user._id);
    if (!aluno.personal) {
      return res.json(null);
    }
    const personal = await User.findById(aluno.personal).select('-senha -resetToken -tokenExpiration');
    if (!personal) {
      return res.json(null);
    }
    res.json(personal);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar personal', error: error.message });
  }
};

// @desc    Atualizar perfil
// @route   PUT /api/users/update
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    const { nome, peso, altura, idade, especialidade, cref, experiencia, telefone, foto } = req.body;

    if (nome) user.nome = nome;
    if (peso !== undefined) user.peso = peso;
    if (altura !== undefined) user.altura = altura;
    if (idade !== undefined) user.idade = idade;
    if (especialidade !== undefined) user.especialidade = especialidade;
    if (cref !== undefined) user.cref = cref;
    if (experiencia !== undefined) user.experiencia = experiencia;
    if (telefone !== undefined) user.telefone = telefone;
    if (foto !== undefined) user.foto = foto;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      nome: updatedUser.nome,
      email: updatedUser.email,
      role: updatedUser.role,
      peso: updatedUser.peso,
      altura: updatedUser.altura,
      idade: updatedUser.idade,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar perfil', error: error.message });
  }
};

// @desc    Deletar conta
// @route   DELETE /api/users/delete
const deleteAccount = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.json({ message: 'Conta deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar conta', error: error.message });
  }
};

// @desc    Solicitar reset de senha
// @route   POST /api/users/forgot-password
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'Email não encontrado' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetToken = resetToken;
    user.tokenExpiration = Date.now() + 3600000; // 1 hora
    await user.save();

    const resetUrl = `http://localhost:5173/reset-password?token=${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: 'TrainTrack - Redefinição de Senha',
      html: `
        <h2>Redefinição de Senha</h2>
        <p>Olá ${user.nome},</p>
        <p>Você solicitou a redefinição da sua senha. Clique no link abaixo:</p>
        <a href="${resetUrl}">Redefinir Senha</a>
        <p>Este link expira em 1 hora.</p>
        <p>Se você não solicitou, ignore este email.</p>
      `,
    });

    res.json({ message: 'Email de recuperação enviado' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao enviar email', error: error.message });
  }
};

// @desc    Redefinir senha
// @route   POST /api/users/reset-password
const resetPassword = async (req, res) => {
  try {
    const { token, novaSenha } = req.body;

    const user = await User.findOne({
      resetToken: token,
      tokenExpiration: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: 'Token inválido ou expirado' });
    }

    user.senha = novaSenha;
    user.resetToken = undefined;
    user.tokenExpiration = undefined;
    await user.save();

    res.json({ message: 'Senha redefinida com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao redefinir senha', error: error.message });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  deleteAccount,
  forgotPassword,
  resetPassword,
  getMeuPersonal,
};
