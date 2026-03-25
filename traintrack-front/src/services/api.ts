const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

function getToken(): string | null {
  const saved = localStorage.getItem('@TrainTrack:auth');
  if (!saved) return null;
  try {
    return JSON.parse(saved).token;
  } catch {
    return null;
  }
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

const handleRequest = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: { ...authHeaders(), ...(options.headers as Record<string, string> || {}) },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Erro na requisição');
  }

  return data;
};

export const api = {
  // Auth
  register: (data: {
    nome: string;
    email: string;
    senha: string;
    role: string;
    peso?: number;
    altura?: number;
    idade?: number;
  }) =>
    handleRequest('/api/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (credentials: { email: string; senha: string }) =>
    handleRequest('/api/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  // Perfil
  getProfile: () => handleRequest('/api/users/me'),
  getMeuPersonal: () => handleRequest('/api/users/meu-personal'),

  updateProfile: (data: {
    nome?: string;
    peso?: number;
    altura?: number;
    idade?: number;
    especialidade?: string;
    cref?: string;
    experiencia?: string;
    telefone?: string;
  }) =>
    handleRequest('/api/users/update', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteAccount: () =>
    handleRequest('/api/users/delete', { method: 'DELETE' }),

  forgotPassword: (email: string) =>
    handleRequest('/api/users/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token: string, novaSenha: string) =>
    handleRequest('/api/users/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, novaSenha }),
    }),

  // Progresso
  getProgressoCarga: (exercicio?: string) =>
    handleRequest(`/api/progressao/progresso-carga?ex=${encodeURIComponent(exercicio || 'Supino Reto')}`),

  getVolumeTotal: () => handleRequest('/api/progressao/volume-total'),

  getExercicios: () => handleRequest('/api/progressao/exercicios-unicos'),

  // Treinos
  getTreinos: () => handleRequest('/api/treinos'),

  saveTreino: (treino: { exercicio: string; carga: number; reps: number; data: string }) =>
    handleRequest('/api/treinos', {
      method: 'POST',
      body: JSON.stringify(treino),
    }),

  deleteTreino: (id: number | string) =>
    handleRequest(`/api/treinos/${id}`, { method: 'DELETE' }),

  // Personal Trainer
  personal: {
    addAluno: (email: string) =>
      handleRequest('/api/personal/alunos', {
        method: 'POST',
        body: JSON.stringify({ email }),
      }),
    
    listAlunos: () => handleRequest('/api/personal/alunos'),
    
    getAlunoDetail: (id: string | number) => handleRequest(`/api/personal/alunos/${id}`),
    
    addTreinoAluno: (alunoId: string | number, treino: { exercicio: string; carga: number; reps: number; series: number; dia: string; data?: string; observacao?: string }) =>
      handleRequest(`/api/personal/alunos/${alunoId}/treinos`, {
        method: 'POST',
        body: JSON.stringify(treino),
      }),
      
    deleteTreinoAluno: (alunoId: string | number, treinoId: string | number) =>
      handleRequest(`/api/personal/alunos/${alunoId}/treinos/${treinoId}`, {
        method: 'DELETE'
      }),
  }
};

