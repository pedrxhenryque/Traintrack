export interface Aluno {
  id: number;
  nome: string;
  email: string;
  idade: number;
  peso: number;
  altura: number;
  objetivo: string;
  foto: string;
  treinos: AlunoTreino[];
  mensagens: Mensagem[];
}

export interface AlunoTreino {
  id: number;
  exercicio: string;
  carga: number;
  reps: number;
  series: number;
  dia: string;
  data?: string;
  observacao?: string;
}

export interface Mensagem {
  id: number;
  de: 'personal' | 'aluno';
  texto: string;
  data: string;
}

const MOCK_ALUNOS: Aluno[] = [
  {
    id: 1,
    nome: 'Lucas Mendes',
    email: 'lucas@email.com',
    idade: 24,
    peso: 78,
    altura: 178,
    objetivo: 'Hipertrofia',
    foto: '',
    treinos: [
      { id: 1, exercicio: 'Supino Reto', carga: 60, reps: 10, series: 4, dia: 'Segunda' },
      { id: 2, exercicio: 'Supino Inclinado', carga: 50, reps: 10, series: 3, dia: 'Segunda' },
      { id: 3, exercicio: 'Agachamento Livre', carga: 100, reps: 8, series: 4, dia: 'Terça' },
      { id: 4, exercicio: 'Leg Press', carga: 200, reps: 10, series: 4, dia: 'Terça' },
    ],
    mensagens: [
      { id: 1, de: 'aluno', texto: 'Oi professor, posso trocar o supino por crossover?', data: '2024-01-15 10:30' },
      { id: 2, de: 'personal', texto: 'Pode sim, mas mantém a carga progressiva!', data: '2024-01-15 11:00' },
    ],
  },
  {
    id: 2,
    nome: 'Ana Silva',
    email: 'ana@email.com',
    idade: 28,
    peso: 62,
    altura: 165,
    objetivo: 'Emagrecimento',
    foto: '',
    treinos: [
      { id: 5, exercicio: 'Esteira', carga: 0, reps: 1, series: 1, dia: 'Segunda', observacao: '30 min' },
      { id: 6, exercicio: 'Agachamento Livre', carga: 40, reps: 15, series: 4, dia: 'Terça' },
    ],
    mensagens: [
      { id: 3, de: 'aluno', texto: 'Posso fazer aeróbico nos dias de folga?', data: '2024-01-16 09:00' },
      { id: 4, de: 'personal', texto: 'Sim! Caminhada leve de 30 min tá ótimo.', data: '2024-01-16 09:15' },
    ],
  },
  {
    id: 3,
    nome: 'Pedro Costa',
    email: 'pedro@email.com',
    idade: 32,
    peso: 90,
    altura: 182,
    objetivo: 'Força',
    foto: '',
    treinos: [
      { id: 7, exercicio: 'Levantamento Terra', carga: 140, reps: 5, series: 5, dia: 'Segunda' },
      { id: 8, exercicio: 'Supino Reto', carga: 80, reps: 5, series: 5, dia: 'Quarta' },
      { id: 9, exercicio: 'Agachamento Livre', carga: 120, reps: 5, series: 5, dia: 'Sexta' },
    ],
    mensagens: [],
  },
  {
    id: 4,
    nome: 'Juliana Rocha',
    email: 'juliana@email.com',
    idade: 22,
    peso: 55,
    altura: 160,
    objetivo: 'Hipertrofia',
    foto: '',
    treinos: [
      { id: 10, exercicio: 'Desenvolvimento', carga: 20, reps: 12, series: 4, dia: 'Segunda' },
      { id: 11, exercicio: 'Rosca Direta', carga: 8, reps: 12, series: 3, dia: 'Quarta' },
    ],
    mensagens: [
      { id: 5, de: 'aluno', texto: 'Tô sentindo dor no ombro, o que faço?', data: '2024-01-17 14:00' },
      { id: 6, de: 'personal', texto: 'Para o desenvolvimento e vem me ver amanhã pra avaliar.', data: '2024-01-17 14:10' },
    ],
  },
  {
    id: 5,
    nome: 'Rafael Santos',
    email: 'rafael@email.com',
    idade: 27,
    peso: 85,
    altura: 175,
    objetivo: 'Resistência',
    foto: '',
    treinos: [],
    mensagens: [],
  },
];

export function getMockAlunos(): Aluno[] {
  const saved = localStorage.getItem('@TrainTrack:alunos');
  if (saved) return JSON.parse(saved);
  localStorage.setItem('@TrainTrack:alunos', JSON.stringify(MOCK_ALUNOS));
  return MOCK_ALUNOS;
}

export function saveMockAlunos(alunos: Aluno[]) {
  localStorage.setItem('@TrainTrack:alunos', JSON.stringify(alunos));
}
