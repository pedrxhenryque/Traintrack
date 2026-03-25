import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Dumbbell, TrendingUp, MessageSquare } from 'lucide-react';
import { api } from '../../services/api';

export default function PersonalDashboard() {
  const [alunos, setAlunos] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.personal.listAlunos()
      .then(data => setAlunos(data))
      .catch(console.error);
  }, []);

  const totalTreinos = alunos.reduce((acc, a) => acc + (a.treinosCount || 0), 0);
  const totalMensagens = 0; // Mock mantido para mensagens
  const alunosSemTreino = alunos.filter(a => (a.treinosCount || 0) === 0).length;

  const stats = [
    { label: 'Alunos', value: alunos.length, icon: Users, color: 'text-primary' },
    { label: 'Treinos Atribuídos', value: totalTreinos, icon: Dumbbell, color: 'text-primary' },
    { label: 'Sem Treino', value: alunosSemTreino, icon: TrendingUp, color: 'text-destructive' },
    { label: 'Mensagens', value: totalMensagens, icon: MessageSquare, color: 'text-primary' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Painel do Personal</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="gym-card flex items-center gap-4">
            <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground tabular">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista rápida de alunos */}
        <div className="gym-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Alunos Recentes</h2>
            <button onClick={() => navigate('/personal-dashboard/alunos')} className="text-sm text-primary hover:underline">
              Ver todos
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {alunos.slice(0, 4).map(aluno => (
              <div
                key={aluno._id}
                onClick={() => navigate(`/personal-dashboard/alunos/${aluno._id}`)}
                className="flex items-center justify-between p-3 rounded-lg bg-background cursor-pointer hover:bg-muted transition-colors"
                style={{ border: '1px solid hsl(var(--border))' }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">{aluno.nome?.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{aluno.nome}</p>
                    <p className="text-xs text-muted-foreground">{aluno.email}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{aluno.treinosCount || 0} treinos</span>
              </div>
            ))}
            {alunos.length === 0 && <p className="text-sm text-muted-foreground">Nenhum aluno vinculado ainda.</p>}
          </div>
        </div>

        {/* Mensagens recentes */}
        <div className="gym-card">
          <h2 className="text-lg font-semibold text-foreground mb-4">Mensagens Recentes</h2>
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">Sistema de mensagens real será implementado em breve.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
