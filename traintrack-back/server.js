const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Carregar variáveis de ambiente
dotenv.config();

// Conectar ao MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/treinos', require('./routes/workoutRoutes'));
app.use('/api/progressao', require('./routes/progressaoRoutes'));
app.use('/api/personal', require('./routes/personalRoutes'));

// Rota de teste
app.get('/', (req, res) => {
  res.json({
    message: '🏋️ TrainTrack API está rodando!',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      treinos: '/api/treinos',
      progressao: '/api/progressao',
    },
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
