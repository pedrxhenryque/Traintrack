import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { User, Save, Trash2, AlertTriangle, Loader2 } from 'lucide-react';

interface ProfileData {
  nome: string;
  idade: string;
  email: string;
  altura: string;
  peso: string;
}

function calcIMC(peso: number, alturaCm: number): { valor: string; classificacao: string; color: string } {
  if (!peso || !alturaCm) return { valor: '--', classificacao: 'Preencha peso e altura', color: 'text-muted-foreground' };
  const alturaM = alturaCm / 100;
  const imc = peso / (alturaM * alturaM);
  const valor = imc.toFixed(1);
  if (imc < 18.5) return { valor, classificacao: 'Abaixo do peso', color: 'text-yellow-600' };
  if (imc < 25) return { valor, classificacao: 'Peso normal', color: 'text-green-600' };
  if (imc < 30) return { valor, classificacao: 'Sobrepeso', color: 'text-orange-500' };
  return { valor, classificacao: 'Obesidade', color: 'text-destructive' };
}

export default function Profile() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<ProfileData>({
    nome: '', idade: '', email: '', altura: '', peso: '',
  });
  const [editing, setEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    api.getProfile()
      .then((data) => {
        setProfile({
          nome: data.nome || '',
          idade: String(data.idade || ''),
          email: data.email || '',
          altura: String(data.altura || ''),
          peso: String(data.peso || ''),
        });
      })
      .catch(() => {
        // Fallback: tenta localStorage
        const saved = localStorage.getItem('@TrainTrack:profile');
        if (saved) setProfile(JSON.parse(saved));
      })
      .finally(() => setLoadingProfile(false));
  }, []);

  const imc = calcIMC(Number(profile.peso), Number(profile.altura));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    try {
      await api.updateProfile({
        nome: profile.nome,
        peso: Number(profile.peso),
        altura: Number(profile.altura),
        idade: Number(profile.idade),
      });
      setEditing(false);
      setSaveMsg('Perfil salvo com sucesso!');
      setTimeout(() => setSaveMsg(''), 2000);
    } catch {
      setSaveMsg('Erro ao salvar perfil.');
      setTimeout(() => setSaveMsg(''), 2000);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await api.deleteAccount();
    } catch {
      // Mesmo com erro, faz logout local
    }
    localStorage.removeItem('@TrainTrack:profile');
    logout();
    navigate('/login');
  };

  const fields: { key: keyof ProfileData; label: string; type: string; suffix?: string }[] = [
    { key: 'nome', label: 'Nome', type: 'text' },
    { key: 'idade', label: 'Idade', type: 'number', suffix: 'anos' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'altura', label: 'Altura', type: 'number', suffix: 'cm' },
    { key: 'peso', label: 'Peso', type: 'number', suffix: 'kg' },
  ];

  if (loadingProfile) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Carregando perfil...</span>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Meu Perfil</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile info */}
        <div className="lg:col-span-2 gym-card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{profile.nome}</h2>
                <p className="text-sm text-muted-foreground">{profile.email}</p>
              </div>
            </div>
            {!editing ? (
              <button onClick={() => setEditing(true)} className="gym-btn-primary text-sm">
                Editar
              </button>
            ) : (
              <button onClick={handleSave} className="gym-btn-primary text-sm flex items-center gap-2">
                <Save className="h-4 w-4" /> Salvar
              </button>
            )}
          </div>

          {saveMsg && <p className="text-green-600 text-sm mb-4">{saveMsg}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(({ key, label, type, suffix }) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">{label}</label>
                {editing ? (
                  <div className="flex items-center gap-2">
                    <input name={key} type={type} value={profile[key]} onChange={handleChange} className="gym-input" />
                    {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
                  </div>
                ) : (
                  <p className="text-foreground tabular">
                    {profile[key]}{suffix ? ` ${suffix}` : ''}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* IMC card */}
        <div className="flex flex-col gap-6">
          <div className="gym-card text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Índice de Massa Corporal</h3>
            <p className={`text-4xl font-bold tabular ${imc.color}`}>{imc.valor}</p>
            <p className={`text-sm mt-1 ${imc.color}`}>{imc.classificacao}</p>
          </div>

          {/* Delete account */}
          <div className="gym-card" style={{ borderColor: 'hsl(var(--destructive) / 0.3)' }}>
            <h3 className="text-sm font-medium text-destructive mb-2">Zona de Perigo</h3>
            {!showDeleteConfirm ? (
              <button onClick={() => setShowDeleteConfirm(true)} className="gym-btn-danger flex items-center gap-2 text-sm">
                <Trash2 className="h-4 w-4" /> Deletar conta
              </button>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Tem certeza? Essa ação é irreversível.</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleDeleteAccount} className="gym-btn-primary text-sm" style={{ background: 'hsl(var(--destructive))' }}>
                    Confirmar
                  </button>
                  <button onClick={() => setShowDeleteConfirm(false)} className="text-sm text-muted-foreground hover:text-foreground">
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

