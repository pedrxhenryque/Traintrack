import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Loader2, Trash2 } from 'lucide-react';

interface Treino {
  id: number;
  exercicio: string;
  carga: number;
  reps: number;
  data: string;
}

export default function WorkoutList() {
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTreinos().then((data: Treino[]) => {
      setTreinos(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number) => {
    await api.deleteTreino(id);
    setTreinos(prev => prev.filter(t => t.id !== id));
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
          <table className="gym-table tabular">
            <thead>
              <tr>
                <th>Exercício</th>
                <th>Carga</th>
                <th>Reps</th>
                <th>Data</th>
                <th className="w-16"></th>
              </tr>
            </thead>
            <tbody>
              {treinos.map(t => (
                <tr key={t.id}>
                  <td className="font-medium">{t.exercicio}</td>
                  <td>{t.carga}kg</td>
                  <td>{t.reps}</td>
                  <td>{t.data}</td>
                  <td>
                    <button onClick={() => handleDelete(t.id)} className="gym-btn-danger p-1" title="Excluir">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
