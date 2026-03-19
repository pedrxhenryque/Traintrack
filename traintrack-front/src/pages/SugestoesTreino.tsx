import { useState } from 'react';
import { Dumbbell, Target, User, ChevronDown, ChevronUp } from 'lucide-react';

interface Treino {
  nome: string;
  exercicios: { nome: string; series: number; reps: string; descanso: string }[];
}

const treinosPorGrupo: Record<string, Treino[]> = {
  'Peito': [
    { nome: 'Treino de Peito Completo', exercicios: [
      { nome: 'Supino Reto', series: 4, reps: '8-12', descanso: '90s' },
      { nome: 'Supino Inclinado', series: 3, reps: '10-12', descanso: '60s' },
      { nome: 'Crucifixo', series: 3, reps: '12-15', descanso: '60s' },
      { nome: 'Crossover', series: 3, reps: '12-15', descanso: '45s' },
    ]},
  ],
  'Costas': [
    { nome: 'Treino de Costas Completo', exercicios: [
      { nome: 'Puxada Frontal', series: 4, reps: '8-12', descanso: '90s' },
      { nome: 'Remada Curvada', series: 4, reps: '8-10', descanso: '90s' },
      { nome: 'Remada Unilateral', series: 3, reps: '10-12', descanso: '60s' },
      { nome: 'Pulldown', series: 3, reps: '12-15', descanso: '60s' },
    ]},
  ],
  'Pernas': [
    { nome: 'Treino de Pernas Completo', exercicios: [
      { nome: 'Agachamento Livre', series: 4, reps: '8-10', descanso: '120s' },
      { nome: 'Leg Press 45°', series: 4, reps: '10-12', descanso: '90s' },
      { nome: 'Cadeira Extensora', series: 3, reps: '12-15', descanso: '60s' },
      { nome: 'Mesa Flexora', series: 3, reps: '12-15', descanso: '60s' },
      { nome: 'Panturrilha em Pé', series: 4, reps: '15-20', descanso: '45s' },
    ]},
  ],
  'Ombros': [
    { nome: 'Treino de Ombros Completo', exercicios: [
      { nome: 'Desenvolvimento com Halteres', series: 4, reps: '8-12', descanso: '90s' },
      { nome: 'Elevação Lateral', series: 4, reps: '12-15', descanso: '60s' },
      { nome: 'Elevação Frontal', series: 3, reps: '12-15', descanso: '60s' },
      { nome: 'Crucifixo Inverso', series: 3, reps: '12-15', descanso: '60s' },
    ]},
  ],
  'Braços': [
    { nome: 'Treino de Braços Completo', exercicios: [
      { nome: 'Rosca Direta', series: 3, reps: '10-12', descanso: '60s' },
      { nome: 'Rosca Martelo', series: 3, reps: '10-12', descanso: '60s' },
      { nome: 'Tríceps Pulley', series: 3, reps: '10-12', descanso: '60s' },
      { nome: 'Tríceps Testa', series: 3, reps: '10-12', descanso: '60s' },
    ]},
  ],
};

const treinosPorObjetivo: Record<string, { descricao: string; dica: string; treino: Treino }> = {
  'Hipertrofia': {
    descricao: 'Foco no aumento de massa muscular',
    dica: 'Séries de 8-12 reps com carga moderada-alta',
    treino: { nome: 'Push/Pull/Legs - Hipertrofia', exercicios: [
      { nome: 'Supino Reto', series: 4, reps: '8-12', descanso: '90s' },
      { nome: 'Desenvolvimento', series: 4, reps: '8-12', descanso: '90s' },
      { nome: 'Tríceps Pulley', series: 3, reps: '10-12', descanso: '60s' },
    ]},
  },
  'Emagrecimento': {
    descricao: 'Circuitos para queima calórica',
    dica: 'Descansos curtos, mais repetições, inclua cardio',
    treino: { nome: 'Circuito Full Body', exercicios: [
      { nome: 'Agachamento Livre', series: 3, reps: '15-20', descanso: '30s' },
      { nome: 'Flexão de Braço', series: 3, reps: '12-15', descanso: '30s' },
      { nome: 'Remada Curvada', series: 3, reps: '15-20', descanso: '30s' },
      { nome: 'Esteira', series: 1, reps: '20 min', descanso: '-' },
    ]},
  },
  'Resistência': {
    descricao: 'Melhore sua resistência muscular e cardiovascular',
    dica: 'Séries altas (15-25 reps), descanso curto',
    treino: { nome: 'Treino de Resistência', exercicios: [
      { nome: 'Leg Press', series: 3, reps: '20-25', descanso: '30s' },
      { nome: 'Puxada Frontal', series: 3, reps: '15-20', descanso: '30s' },
      { nome: 'Supino Reto', series: 3, reps: '15-20', descanso: '30s' },
      { nome: 'Bicicleta Ergométrica', series: 1, reps: '15 min', descanso: '-' },
    ]},
  },
};

function getSugestaoPerfilText(): string | null {
  const saved = localStorage.getItem('@TrainTrack:profile');
  if (!saved) return null;
  const { peso, altura } = JSON.parse(saved);
  if (!peso || !altura) return null;
  const imc = Number(peso) / ((Number(altura) / 100) ** 2);
  if (imc < 18.5) return 'Com base no seu IMC (abaixo do peso), recomendamos treinos de Hipertrofia com foco em ganho de massa.';
  if (imc < 25) return 'Com base no seu IMC (peso normal), você pode focar em Hipertrofia ou Resistência conforme seu objetivo.';
  if (imc < 30) return 'Com base no seu IMC (sobrepeso), recomendamos treinos de Emagrecimento com circuitos e cardio.';
  return 'Com base no seu IMC (obesidade), recomendamos iniciar com treinos leves de Emagrecimento e acompanhamento profissional.';
}

export default function SugestoesTreino() {
  const [expandedGrupo, setExpandedGrupo] = useState<string | null>(null);
  const [expandedObjetivo, setExpandedObjetivo] = useState<string | null>(null);
  const sugestaoPerfil = getSugestaoPerfilText();

  const toggleGrupo = (g: string) => setExpandedGrupo(prev => prev === g ? null : g);
  const toggleObjetivo = (o: string) => setExpandedObjetivo(prev => prev === o ? null : o);

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Sugestões de Treino</h1>

      {/* Sugestão baseada no perfil */}
      {sugestaoPerfil && (
        <div className="gym-card mb-6 flex items-start gap-3" style={{ borderLeft: '4px solid hsl(var(--primary))' }}>
          <User className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Sugestão Personalizada</h3>
            <p className="text-sm text-muted-foreground">{sugestaoPerfil}</p>
          </div>
        </div>
      )}

      {/* Por grupo muscular */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Dumbbell className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Por Grupo Muscular</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(treinosPorGrupo).map(([grupo, treinos]) => (
            <div key={grupo} className="gym-card self-start">
              <button
                onClick={() => toggleGrupo(grupo)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="font-medium text-foreground">{grupo}</span>
                {expandedGrupo === grupo ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {expandedGrupo === grupo && treinos.map((t, i) => (
                <div key={i} className="mt-4 pt-4" style={{ borderTop: '1px solid hsl(var(--border))' }}>
                  <p className="text-sm font-medium text-primary mb-3">{t.nome}</p>
                  <div className="overflow-x-auto">
                    <table className="gym-table text-sm">
                      <thead>
                        <tr>
                          <th>Exercício</th>
                          <th>Séries</th>
                          <th>Reps</th>
                          <th>Descanso</th>
                        </tr>
                      </thead>
                      <tbody>
                        {t.exercicios.map((ex, j) => (
                          <tr key={j}>
                            <td className="text-foreground">{ex.nome}</td>
                            <td className="tabular">{ex.series}</td>
                            <td className="tabular">{ex.reps}</td>
                            <td className="text-muted-foreground">{ex.descanso}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Por objetivo */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Por Objetivo</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Object.entries(treinosPorObjetivo).map(([objetivo, data]) => (
            <div key={objetivo} className="gym-card self-start">
              <button
                onClick={() => toggleObjetivo(objetivo)}
                className="w-full text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{objetivo}</span>
                  {expandedObjetivo === objetivo ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{data.descricao}</p>
              </button>
              {expandedObjetivo === objetivo && (
                <div className="mt-4 pt-4" style={{ borderTop: '1px solid hsl(var(--border))' }}>
                  <p className="text-xs text-primary font-medium mb-2">💡 {data.dica}</p>
                  <p className="text-sm font-medium text-foreground mb-3">{data.treino.nome}</p>
                  <div className="overflow-x-auto">
                    <table className="gym-table text-sm">
                      <thead>
                        <tr>
                          <th>Exercício</th>
                          <th>Séries</th>
                          <th>Reps</th>
                          <th>Descanso</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.treino.exercicios.map((ex, j) => (
                          <tr key={j}>
                            <td className="text-foreground">{ex.nome}</td>
                            <td className="tabular">{ex.series}</td>
                            <td className="tabular">{ex.reps}</td>
                            <td className="text-muted-foreground">{ex.descanso}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
