import { EXERCICIOS } from '../constants/exercicios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const mockData = {
  treinos: [
    { id: 1, exercicio: 'Supino Reto', carga: 60, reps: 10, data: '2023-10-01' },
    { id: 2, exercicio: 'Supino Reto', carga: 65, reps: 10, data: '2023-10-08' },
    { id: 3, exercicio: 'Supino Reto', carga: 65, reps: 10, data: '2023-10-15' },
    { id: 4, exercicio: 'Supino Reto', carga: 70, reps: 10, data: '2023-10-22' },
    { id: 5, exercicio: 'Agachamento Livre', carga: 100, reps: 8, data: '2023-10-02' },
    { id: 6, exercicio: 'Agachamento Livre', carga: 110, reps: 8, data: '2023-10-09' },
    { id: 7, exercicio: 'Agachamento Livre', carga: 120, reps: 8, data: '2023-10-16' },
    { id: 8, exercicio: 'Remada Curvada', carga: 60, reps: 10, data: '2023-10-03' },
    { id: 9, exercicio: 'Remada Curvada', carga: 65, reps: 10, data: '2023-10-10' },
    { id: 10, exercicio: 'Rosca Direta', carga: 20, reps: 12, data: '2023-10-04' },
    { id: 11, exercicio: 'Rosca Direta', carga: 22, reps: 12, data: '2023-10-11' },
    { id: 12, exercicio: 'Levantamento Terra', carga: 140, reps: 5, data: '2023-10-05' },
    { id: 13, exercicio: 'Desenvolvimento', carga: 40, reps: 12, data: '2023-10-06' },
  ]
};

function getProgressoCargaFromTreinos(exercicio: string) {
  const treinos = mockData.treinos
    .filter(t => t.exercicio === exercicio)
    .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime());

  return treinos.map((t, i) => ({
    semana: `Semana ${i + 1}`,
    carga: t.carga,
  }));
}

function getVolumeTotalFromTreinos() {
  const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const volumeByDay: Record<string, number> = {};
  dias.forEach(d => (volumeByDay[d] = 0));

  mockData.treinos.forEach(t => {
    const dayIndex = new Date(t.data).getDay();
    const dayName = dias[dayIndex];
    volumeByDay[dayName] += t.carga * t.reps;
  });

  return dias.map(dia => ({ dia, volume: volumeByDay[dia] }));
}

function getExerciciosUnicos() {
  const usados = [...new Set(mockData.treinos.map(t => t.exercicio))];
  // Return used exercises first, then the rest
  const restantes = EXERCICIOS.filter(e => !usados.includes(e));
  return [...usados, ...restantes];
}

interface RequestOptions {
  method?: string;
  body?: string;
  headers?: Record<string, string>;
}

const handleRequest = async (endpoint: string, options: RequestOptions = {}) => {
  try {
    if (!BASE_URL) throw new Error("No API URL");
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error("API Error");
    return await response.json();
  } catch {
    console.warn(`Usando dados mockados para: ${endpoint}`);
    await new Promise(res => setTimeout(res, 400));

    const exParam = new URLSearchParams(endpoint.split('?')[1] || '').get('ex') || 'Supino Reto';

    if (endpoint.includes('progresso-carga')) return getProgressoCargaFromTreinos(exParam);
    if (endpoint.includes('volume-total')) return getVolumeTotalFromTreinos();
    if (endpoint.includes('exercicios-unicos')) return getExerciciosUnicos();
    if (endpoint === '/api/treinos' && options.method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const newTreino = { id: Date.now(), ...body };
      mockData.treinos.push(newTreino);
      return newTreino;
    }
    if (endpoint === '/api/treinos') return [...mockData.treinos];
    if (endpoint.includes('/api/treinos/') && options.method === 'DELETE') {
      const id = Number(endpoint.split('/').pop());
      const idx = mockData.treinos.findIndex(t => t.id === id);
      if (idx !== -1) mockData.treinos.splice(idx, 1);
      return { success: true };
    }
    return { success: true };
  }
};

export const api = {
  login: (credentials: { email: string; password: string }) =>
    handleRequest('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getProgressoCarga: (exercicio?: string) =>
    handleRequest(`/api/progressao/progresso-carga?ex=${exercicio || 'Supino'}`),
  getVolumeTotal: () => handleRequest('/api/progressao/volume-total'),
  getExercicios: () => handleRequest('/api/progressao/exercicios-unicos'),
  getTreinos: () => handleRequest('/api/treinos'),
  saveTreino: (treino: { exercicio: string; carga: number; reps: number; data: string }) =>
    handleRequest('/api/treinos', { method: 'POST', body: JSON.stringify(treino) }),
  deleteTreino: (id: number) => handleRequest(`/api/treinos/${id}`, { method: 'DELETE' }),
};
