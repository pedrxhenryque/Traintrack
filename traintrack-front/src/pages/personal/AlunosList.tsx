import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, Plus, UserPlus } from 'lucide-react';
import { api } from '../../services/api';

export default function AlunosList() {
  const [alunos, setAlunos] = useState<any[]>([]);
  const [busca, setBusca] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [novoEmail, setNovoEmail] = useState('');
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState('');
  const navigate = useNavigate();

  const carregaAlunos = () => {
    api.personal.listAlunos()
      .then(data => setAlunos(data))
      .catch(console.error);
  };

  useEffect(() => {
    carregaAlunos();
  }, []);

  const addAluno = async () => {
    setAddError('');
    setAddSuccess('');
    if (!novoEmail.trim()) {
      setAddError('Preencha o email do aluno.');
      return;
    }
    
    try {
      await api.personal.addAluno(novoEmail.trim());
      setAddSuccess('Aluno adicionado com sucesso!');
      setNovoEmail('');
      carregaAlunos();
      setTimeout(() => setShowAddForm(false), 1500);
    } catch (err: any) {
      setAddError(err.message || 'Erro ao adicionar. Verifique se o email está correto ou se já não é seu aluno.');
    }
  };

  const filtrados = alunos.filter(a =>
    a.nome?.toLowerCase().includes(busca.toLowerCase()) ||
    a.email?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" /> Meus Alunos
        </h1>
        <button onClick={() => { setShowAddForm(!showAddForm); setAddSuccess(''); setAddError(''); }} className="gym-btn-primary text-sm flex items-center gap-2">
          <UserPlus className="h-4 w-4" /> Adicionar Aluno
        </button>
      </div>

      {showAddForm && (
        <div className="gym-card mb-6">
          <h3 className="text-sm font-semibold text-foreground mb-3">Vincular aluno à sua carteira</h3>
          <p className="text-xs text-muted-foreground mb-3">O aluno já deve estar cadastrado no sistema. Informe o e-mail dele:</p>
          <div className="flex flex-col gap-3 max-w-sm mb-3">
            <input type="email" value={novoEmail} onChange={e => setNovoEmail(e.target.value)} className="gym-input" placeholder="email@exemplo.com" />
          </div>
          {addError && <p className="text-destructive text-sm mb-2">{addError}</p>}
          {addSuccess && <p className="text-green-600 text-sm mb-2">{addSuccess}</p>}
          <button onClick={addAluno} className="gym-btn-primary text-sm">Vincular Aluno</button>
        </div>
      )}

      <div className="gym-card mb-6">
        <div className="flex items-center gap-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar aluno por nome ou email..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="gym-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtrados.map(aluno => (
          <div
            key={aluno._id}
            onClick={() => navigate(`/personal-dashboard/alunos/${aluno._id}`)}
            className="gym-card cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">{aluno.nome?.charAt(0)}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{aluno.nome}</p>
                <p className="text-sm text-muted-foreground">{aluno.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Treinos</p>
                <p className="font-medium text-foreground tabular">{aluno.treinosCount || 0}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Peso</p>
                <p className="font-medium text-foreground tabular">{aluno.peso || 0} kg</p>
              </div>
              <div>
                <p className="text-muted-foreground">Altura</p>
                <p className="font-medium text-foreground tabular">{aluno.altura || 0} cm</p>
              </div>
              <div>
                <p className="text-muted-foreground">Idade</p>
                <p className="font-medium text-foreground tabular">{aluno.idade || 0} anos</p>
              </div>
            </div>
            {(aluno.treinosCount || 0) === 0 && (
              <div className="mt-3 flex items-center gap-1 text-xs text-destructive">
                <Plus className="h-3 w-3" /> Sem treino atribuído
              </div>
            )}
          </div>
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nenhum aluno encontrado ou cadastrado.
        </div>
      )}
    </div>
  );
}
