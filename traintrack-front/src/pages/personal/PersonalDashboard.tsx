import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Dumbbell, TrendingUp, MessageSquare } from 'lucide-react';
import { getMockAlunos, Aluno } from '../../data/mockAlunos';

export default function PersonalDashboard() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAlunos(getMockAlunos());
  }, []);

  const totalTreinos = alunos.reduce((acc, a) => acc + a.treinos.length, 0);
  const totalMensagens = alunos.reduce((acc, a) => acc + a.mensagens.length, 0);
  const alunosSemTreino = alunos.filter(a => a.treinos.length === 0).length;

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
                key={aluno.id}
                onClick={() => navigate(`/personal-dashboard/alunos/${aluno.id}`)}
                className="flex items-center justify-between p-3 rounded-lg bg-background cursor-pointer hover:bg-muted transition-colors"
                style={{ border: '1px solid hsl(var(--border))' }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">{aluno.nome.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{aluno.nome}</p>
                    <p className="text-xs text-muted-foreground">{aluno.objetivo}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{aluno.treinos.length} treinos</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mensagens recentes */}
        <div className="gym-card">
          <h2 className="text-lg font-semibold text-foreground mb-4">Mensagens Recentes</h2>
          <div className="flex flex-col gap-3">
            {alunos
              .flatMap(a => a.mensagens.map(m => ({ ...m, alunoNome: a.nome, alunoId: a.id })))
              .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())
              .slice(0, 5)
              .map(msg => (
                <div
                  key={msg.id}
                  onClick={() => navigate(`/personal-dashboard/alunos/${msg.alunoId}`)}
                  className="p-3 rounded-lg bg-background cursor-pointer hover:bg-muted transition-colors"
                  style={{ border: '1px solid hsl(var(--border))' }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{msg.alunoNome}</span>
                    <span className="text-xs text-muted-foreground">{msg.data}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{msg.texto}</p>
                </div>
              ))}
            {totalMensagens === 0 && <p className="text-sm text-muted-foreground">Nenhuma mensagem ainda.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
