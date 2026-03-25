const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'Nome é obrigatório'],
    },
    email: {
      type: String,
      required: [true, 'Email é obrigatório'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    senha: {
      type: String,
      required: [true, 'Senha é obrigatória'],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['aluno', 'personal'],
      default: 'aluno',
    },
    peso: {
      type: Number,
      default: 0,
    },
    altura: {
      type: Number,
      default: 0,
    },
    idade: {
      type: Number,
      default: 0,
    },
    // Campos para personal
    especialidade: { type: String, default: '' },
    cref: { type: String, default: '' },
    experiencia: { type: String, default: '' },
    telefone: { type: String, default: '' },
    foto: { type: String, default: '' },
    // Reset de senha
    resetToken: String,
    tokenExpiration: Date,
    // Referência ao personal (para o aluno)
    personal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Hash da senha antes de salvar
userSchema.pre('save', async function (next) {
  if (!this.isModified('senha')) return next();
  const salt = await bcrypt.genSalt(10);
  this.senha = await bcrypt.hash(this.senha, salt);
  next();
});

// Método para comparar senhas
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.senha);
};

module.exports = mongoose.model('User', userSchema);
