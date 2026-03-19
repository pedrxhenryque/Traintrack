import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { CheckCircle } from 'lucide-react';
import { EXERCICIOS } from '../constants/exercicios';

export default function WorkoutForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ exercicio: '', carga: '', reps: '', data: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.exercicio || !form.carga || !form.reps || !form.data) {
      setError('Preencha todos os campos');
      return;
    }
    setLoading(true);
    try {
      await api.saveTreino({
        exercicio: form.exercicio,
        carga: Number(form.carga),
        reps: Number(form.reps),
        data: form.data,
      });
      setSuccess(true);
      setTimeout(() => navigate('/treinos'), 1200);
    } catch {
      setError('Erro ao salvar treino.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <CheckCircle className="h-12 w-12 text-green-500" />
        <p className="text-lg font-medium text-foreground">Treino salvo com sucesso!</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Adicionar Treino</h1>
      <div className="gym-card max-w-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Exercício</label>
            <select name="exercicio" value={form.exercicio} onChange={handleChange} className="gym-input">
              <option value="">Selecione um exercício</option>
              {EXERCICIOS.map(ex => (
                <option key={ex} value={ex}>{ex}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground">Carga (kg)</label>
              <input name="carga" type="number" value={form.carga} onChange={handleChange} placeholder="80" className="gym-input" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground">Repetições</label>
              <input name="reps" type="number" value={form.reps} onChange={handleChange} placeholder="10" className="gym-input" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Data</label>
            <input name="data" type="date" value={form.data} onChange={handleChange} className="gym-input" />
          </div>
          {error && <p className="text-destructive text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="gym-btn-primary mt-2">
            {loading ? 'Salvando...' : 'Salvar Treino'}
          </button>
        </form>
      </div>
    </div>
  );
}
