import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Send, Dumbbell, MessageSquare, TrendingUp } from 'lucide-react';
import { getMockAlunos, saveMockAlunos, Aluno, AlunoTreino } from '../../data/mockAlunos';
import { EXERCICIOS } from '../../constants/exercicios';

type Tab = 'treinos' | 'mensagens' | 'progresso';

export default function AlunoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [tab, setTab] = useState<Tab>('treinos');
  const [novaMensagem, setNovaMensagem] = useState('');

  // Form novo treino
  const [showForm, setShowForm] = useState(false);
  const [novoExercicio, setNovoExercicio] = useState(EXERCICIOS[0]);
  const [novoCarga, setNovoCarga] = useState('');
  const [novoReps, setNovoReps] = useState('');
  const [novoSeries, setNovoSeries] = useState('');
  const [novoDia, setNovoDia] = useState('Segunda');
  const [novoData, setNovoData] = useState('');
  const [novoObs, setNovoObs] = useState('');

  useEffect(() => {
    const alunos = getMockAlunos();
    const found = alunos.find(a => a.id === Number(id));
    setAluno(found || null);
  }, [id]);

  if (!aluno) return <div className="text-muted-foreground">Aluno não encontrado.</div>;

  const updateAluno = (updated: Aluno) => {
    setAluno(updated);
    const alunos = getMockAlunos().map(a => a.id === updated.id ? updated : a);
    saveMockAlunos(alunos);
  };

  const addTreino = () => {
    if (!novoCarga || !novoReps || !novoSeries) return;
    const novo: AlunoTreino = {
      id: Date.now(),
      exercicio: novoExercicio,
      carga: Number(novoCarga),
      reps: Number(novoReps),
      series: Number(novoSeries),
      dia: novoDia,
      data: novoData || undefined,
      observacao: novoObs || undefined,
    };
    updateAluno({ ...aluno, treinos: [...aluno.treinos, novo] });
    setNovoCarga(''); setNovoReps(''); setNovoSeries(''); setNovoData(''); setNovoObs('');
    setShowForm(false);
  };

  const removeTreino = (treinoId: number) => {
    updateAluno({ ...aluno, treinos: aluno.treinos.filter(t => t.id !== treinoId) });
  };

  const sendMensagem = () => {
    if (!novaMensagem.trim()) return;
    const msg = {
      id: Date.now(),
      de: 'personal' as const,
      texto: novaMensagem,
      data: new Date().toLocaleString('pt-BR'),
    };
    updateAluno({ ...aluno, mensagens: [...aluno.mensagens, msg] });
    setNovaMensagem('');
  };

  const dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const treinosPorDia = dias.map(dia => ({
    dia,
    treinos: aluno.treinos.filter(t => t.dia === dia),
  })).filter(d => d.treinos.length > 0);

  const tabs: { key: Tab; label: string; icon: typeof Dumbbell }[] = [
    { key: 'treinos', label: 'Treinos', icon: Dumbbell },
    { key: 'mensagens', label: 'Mensagens', icon: MessageSquare },
    { key: 'progresso', label: 'Progresso', icon: TrendingUp },
  ];

  return (
    <div>
      <button onClick={() => navigate('/personal-dashboard/alunos')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Voltar
      </button>

      {/* Header do aluno */}
      <div className="gym-card mb-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">{aluno.nome.charAt(0)}</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{aluno.nome}</h1>
            <p className="text-sm text-muted-foreground">{aluno.objetivo} • {aluno.idade} anos • {aluno.peso}kg • {aluno.altura}cm</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === key ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground'
            }`}
            style={tab !== key ? { border: '1px solid hsl(var(--border))' } : {}}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* Tab: Treinos */}
      {tab === 'treinos' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Ficha de Treino</h2>
            <button onClick={() => setShowForm(!showForm)} className="gym-btn-primary text-sm flex items-center gap-2">
              <Plus className="h-4 w-4" /> Adicionar Exercício
            </button>
          </div>

          {showForm && (
            <div className="gym-card mb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Exercício</label>
                  <select value={novoExercicio} onChange={e => setNovoExercicio(e.target.value)} className="gym-input">
                    {EXERCICIOS.map(ex => <option key={ex} value={ex}>{ex}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Dia</label>
                  <select value={novoDia} onChange={e => setNovoDia(e.target.value)} className="gym-input">
                    {dias.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Carga (kg)</label>
                  <input type="number" value={novoCarga} onChange={e => setNovoCarga(e.target.value)} className="gym-input" placeholder="60" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Repetições</label>
                  <input type="number" value={novoReps} onChange={e => setNovoReps(e.target.value)} className="gym-input" placeholder="10" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Séries</label>
                  <input type="number" value={novoSeries} onChange={e => setNovoSeries(e.target.value)} className="gym-input" placeholder="4" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Data</label>
                  <input type="date" value={novoData} onChange={e => setNovoData(e.target.value)} className="gym-input" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted-foreground">Observação</label>
                  <input type="text" value={novoObs} onChange={e => setNovoObs(e.target.value)} className="gym-input" placeholder="Opcional" />
                </div>
              </div>
              <button onClick={addTreino} className="gym-btn-primary text-sm">Salvar Exercício</button>
            </div>
          )}

          {treinosPorDia.length === 0 ? (
            <div className="gym-card text-center text-muted-foreground py-8">
              Nenhum treino atribuído. Clique em "Adicionar Exercício" para montar a ficha.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {treinosPorDia.map(({ dia, treinos }) => (
                <div key={dia} className="gym-card">
                  <h3 className="text-sm font-semibold text-primary mb-3">{dia}</h3>
                  <div className="overflow-x-auto">
                    <table className="gym-table">
                      <thead>
                        <tr>
                          <th>Exercício</th>
                          <th>Carga</th>
                          <th>Reps</th>
                          <th>Séries</th>
                          <th>Data</th>
                          <th>Obs</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {treinos.map(t => (
                          <tr key={t.id}>
                            <td className="text-foreground font-medium">{t.exercicio}</td>
                            <td className="tabular">{t.carga} kg</td>
                            <td className="tabular">{t.reps}</td>
                            <td className="tabular">{t.series}</td>
                            <td className="text-muted-foreground text-sm">{t.data || '—'}</td>
                            <td className="text-muted-foreground text-sm">{t.observacao || '—'}</td>
                            <td>
                              <button onClick={() => removeTreino(t.id)} className="text-destructive hover:text-destructive/80 transition-colors">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Mensagens */}
      {tab === 'mensagens' && (
        <div className="gym-card">
          <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto mb-4">
            {aluno.mensagens.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">Nenhuma mensagem ainda.</p>
            )}
            {aluno.mensagens.map(msg => (
              <div
                key={msg.id}
                className={`p-3 rounded-lg max-w-[80%] ${
                  msg.de === 'personal'
                    ? 'bg-primary/10 text-foreground ml-auto'
                    : 'bg-muted text-foreground'
                }`}
              >
                <p className="text-sm">{msg.texto}</p>
                <p className="text-xs text-muted-foreground mt-1">{msg.data}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={novaMensagem}
              onChange={e => setNovaMensagem(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMensagem()}
              placeholder="Digite sua mensagem..."
              className="gym-input flex-1"
            />
            <button onClick={sendMensagem} className="gym-btn-primary flex items-center gap-2 text-sm">
              <Send className="h-4 w-4" /> Enviar
            </button>
          </div>
        </div>
      )}

      {/* Tab: Progresso */}
      {tab === 'progresso' && (
        <div className="gym-card">
          <h2 className="text-lg font-semibold text-foreground mb-4">Progresso do Aluno</h2>
          {aluno.treinos.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sem dados de treino para acompanhar.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...new Set(aluno.treinos.map(t => t.exercicio))].map(ex => {
                const treinos = aluno.treinos.filter(t => t.exercicio === ex);
                const maxCarga = Math.max(...treinos.map(t => t.carga));
                const totalVolume = treinos.reduce((acc, t) => acc + t.carga * t.reps * t.series, 0);
                return (
                  <div key={ex} className="p-4 rounded-lg bg-background" style={{ border: '1px solid hsl(var(--border))' }}>
                    <p className="font-medium text-foreground text-sm mb-2">{ex}</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Carga máx:</span>
                      <span className="font-semibold text-primary tabular">{maxCarga} kg</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Volume total:</span>
                      <span className="font-semibold text-foreground tabular">{totalVolume.toLocaleString()} kg</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
