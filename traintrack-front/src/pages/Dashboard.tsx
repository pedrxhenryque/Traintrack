import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { api } from '../services/api';
import { Loader2 } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

export default function Dashboard() {
  const [exercicios, setExercicios] = useState<string[]>([]);
  const [selectedEx, setSelectedEx] = useState('');
  const [cargaData, setCargaData] = useState<any>(null);
  const [volumeData, setVolumeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getExercicios().then((exs: string[]) => {
      setExercicios(exs);
      if (exs.length > 0) setSelectedEx(exs[0]);
    });
  }, []);

  useEffect(() => {
    if (!selectedEx) return;
    setLoading(true);
    Promise.all([api.getProgressoCarga(selectedEx), api.getVolumeTotal()])
      .then(([progresso, volume]) => {
        setCargaData({
          labels: progresso.map((p: any) => p.semana),
          datasets: [{
            label: 'Carga (kg)',
            data: progresso.map((p: any) => p.carga),
            borderColor: 'hsl(217, 91%, 60%)',
            backgroundColor: 'hsla(217, 91%, 60%, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: 'hsl(217, 91%, 60%)',
          }]
        });
        setVolumeData({
          labels: volume.map((v: any) => v.dia),
          datasets: [{
            label: 'Volume Total (kg)',
            data: volume.map((v: any) => v.volume),
            backgroundColor: 'hsla(217, 91%, 60%, 0.6)',
            borderRadius: 6,
          }]
        });
        setLoading(false);
      });
  }, [selectedEx]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#111827', titleColor: '#fff', bodyColor: '#d1d5db', cornerRadius: 8, padding: 12 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#6b7280' } },
      y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { color: '#6b7280' } },
    },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Carregando dashboard...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-foreground">Seu Progresso</h1>
        <select
          value={selectedEx}
          onChange={e => setSelectedEx(e.target.value)}
          className="gym-input w-auto"
        >
          {exercicios.map(ex => (
            <option key={ex} value={ex}>{ex}</option>
          ))}
        </select>
      </div>

      {(!cargaData || cargaData.labels.length === 0) ? (
        <div className="gym-card text-center py-12">
          <p className="text-muted-foreground">Nenhum dado de progresso encontrado para <strong>{selectedEx}</strong>.</p>
          <p className="text-sm text-muted-foreground mt-1">Adicione treinos desse exercício para ver a evolução aqui.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="gym-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Evolução de Carga — {selectedEx}</h3>
            <Line data={cargaData} options={chartOptions} />
          </div>
          <div className="gym-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Volume por Dia</h3>
            {volumeData ? <Bar data={volumeData} options={chartOptions} /> : <p className="text-muted-foreground">Nenhum dado encontrado</p>}
          </div>
        </div>
      )}
    </div>
  );
}
