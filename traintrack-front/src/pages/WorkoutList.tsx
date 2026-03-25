import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Loader2, Trash2 } from 'lucide-react';

interface Treino {
  _id: string;
  exercicio: string;
  carga: number;
  reps: number;
  series?: number;
  data?: string;
  dia?: string;
  observacao?: string;
  criadoPor?: string;
}

export default function WorkoutList() {
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTreinos().then((data: any) => {
      setTreinos(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este treino?')) {
      try {
        await api.deleteTreino(id);
        setTreinos(prev => prev.filter(t => t._id !== id));
      } catch (err) {
        console.error(err);
        alert('Erro ao excluir treino');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Carregando treinos...</span>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Histórico de Treinos</h1>
      <div className="gym-card p-0 overflow-hidden">
        {treinos.length === 0 ? (
          <p className="text-muted-foreground p-6">Nenhum treino registrado ainda.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="gym-table tabular w-full left-align">
              <thead>
                <tr>
                  <th>Dia/Data</th>
                  <th>Exercício</th>
                  <th>Carga</th>
                  <th>Séries x Reps</th>
                  <th>Observação (Personal)</th>
                  <th className="w-16"></th>
                </tr>
              </thead>
              <tbody>
                {treinos.map(t => (
                  <tr key={t._id}>
                    <td>
                      <span className="font-medium text-foreground">{t.dia || '—'}</span>
                      {t.data && <p className="text-xs text-muted-foreground">{t.data}</p>}
                    </td>
                    <td className="font-medium text-primary">{t.exercicio}</td>
                    <td>{t.carga} kg</td>
                    <td>{t.series || 0} x {t.reps}</td>
                    <td className="text-sm text-muted-foreground max-w-[200px] truncate" title={t.observacao}>
                      {t.observacao ? (
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">{t.observacao}</span>
                      ) : '—'}
                    </td>
                    <td>
                      <button onClick={() => handleDelete(t._id)} className="gym-btn-danger p-1" title="Excluir">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
