import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, Plus, UserPlus } from 'lucide-react';
import { getMockAlunos, saveMockAlunos, Aluno } from '../../data/mockAlunos';

export default function AlunosList() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [busca, setBusca] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [novoEmail, setNovoEmail] = useState('');
  const [novoNome, setNovoNome] = useState('');
  const [addError, setAddError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setAlunos(getMockAlunos());
  }, []);

  const addAluno = () => {
    setAddError('');
    if (!novoEmail.trim() || !novoNome.trim()) {
      setAddError('Preencha nome e email.');
      return;
    }
    if (alunos.some(a => a.email === novoEmail.trim())) {
      setAddError('Já existe um aluno com esse email.');
      return;
    }
    const novo: Aluno = {
      id: Date.now(),
      nome: novoNome.trim(),
      email: novoEmail.trim(),
      idade: 0,
      peso: 0,
      altura: 0,
      objetivo: 'Não definido',
      foto: '',
      treinos: [],
      mensagens: [],
    };
    const updated = [...alunos, novo];
    setAlunos(updated);
    saveMockAlunos(updated);
    setNovoEmail('');
    setNovoNome('');
    setShowAddForm(false);
  };

  const filtrados = alunos.filter(a =>
    a.nome.toLowerCase().includes(busca.toLowerCase()) ||
    a.objetivo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" /> Meus Alunos
        </h1>
        <button onClick={() => setShowAddForm(!showAddForm)} className="gym-btn-primary text-sm flex items-center gap-2">
          <UserPlus className="h-4 w-4" /> Adicionar Aluno
        </button>
      </div>

      {showAddForm && (
        <div className="gym-card mb-6">
          <h3 className="text-sm font-semibold text-foreground mb-3">Adicionar aluno por email</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-muted-foreground">Nome</label>
              <input type="text" value={novoNome} onChange={e => setNovoNome(e.target.value)} className="gym-input" placeholder="Nome do aluno" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-muted-foreground">Email</label>
              <input type="email" value={novoEmail} onChange={e => setNovoEmail(e.target.value)} className="gym-input" placeholder="email@exemplo.com" />
            </div>
          </div>
          {addError && <p className="text-destructive text-sm mb-2">{addError}</p>}
          <button onClick={addAluno} className="gym-btn-primary text-sm">Adicionar</button>
        </div>
      )}

      <div className="gym-card mb-6">
        <div className="flex items-center gap-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar aluno por nome ou objetivo..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="gym-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtrados.map(aluno => (
          <div
            key={aluno.id}
            onClick={() => navigate(`/personal-dashboard/alunos/${aluno.id}`)}
            className="gym-card cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">{aluno.nome.charAt(0)}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{aluno.nome}</p>
                <p className="text-sm text-muted-foreground">{aluno.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Objetivo</p>
                <p className="font-medium text-foreground">{aluno.objetivo}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Treinos</p>
                <p className="font-medium text-foreground tabular">{aluno.treinos.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Peso</p>
                <p className="font-medium text-foreground tabular">{aluno.peso} kg</p>
              </div>
              <div>
                <p className="text-muted-foreground">Idade</p>
                <p className="font-medium text-foreground tabular">{aluno.idade} anos</p>
              </div>
            </div>
            {aluno.treinos.length === 0 && (
              <div className="mt-3 flex items-center gap-1 text-xs text-destructive">
                <Plus className="h-3 w-3" /> Sem treino atribuído
              </div>
            )}
          </div>
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nenhum aluno encontrado.
        </div>
      )}
    </div>
  );
}
