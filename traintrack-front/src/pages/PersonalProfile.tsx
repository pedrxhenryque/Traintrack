import { useState, useEffect } from 'react';
import { User, Phone, Save, Loader2, Info } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface PersonalData {
  nome: string;
  especialidade: string;
  cref: string;
  experiencia: string;
  telefone: string;
  foto: string;
}

export default function PersonalProfile() {
  const { user } = useAuth();
  const isAluno = user?.role === 'aluno';

  const [personal, setPersonal] = useState<PersonalData | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    const fetchProfile = isAluno ? api.getMeuPersonal() : api.getProfile();

    fetchProfile
      .then(data => {
        if (!data) {
          setPersonal(null);
        } else {
          setPersonal({
            nome: data.nome || '',
            especialidade: data.especialidade || '',
            cref: data.cref || '',
            experiencia: data.experiencia || '',
            telefone: data.telefone || '',
            foto: data.foto || '',
          });
        }
      })
      .catch(err => console.error("Erro ao carregar perfil", err))
      .finally(() => setLoading(false));
  }, [isAluno]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (personal) {
      setPersonal(prev => prev ? { ...prev, [e.target.name]: e.target.value } : null);
    }
  };

  const handleSave = async () => {
    if (!personal) return;
    try {
      await api.updateProfile({
        nome: personal.nome,
        especialidade: personal.especialidade,
        cref: personal.cref,
        experiencia: personal.experiencia,
        telefone: personal.telefone,
      });
      setEditing(false);
      setSaveMsg('Perfil salvo com sucesso!');
      setTimeout(() => setSaveMsg(''), 2000);
    } catch {
      setSaveMsg('Erro ao salvar perfil.');
      setTimeout(() => setSaveMsg(''), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Carregando perfil...</span>
      </div>
    );
  }

  if (isAluno && !personal) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-6">Meu Personal Trainer</h1>
        <div className="gym-card text-center py-12 flex flex-col items-center">
          <Info className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-lg font-semibold text-foreground mb-2">Você ainda não tem um personal vinculado</h2>
          <p className="text-muted-foreground max-w-md">
            O seu personal trainer precisa adicionar o seu e-mail ({user?.email}) na lista de alunos dele para que vocês fiquem conectados.
          </p>
        </div>
      </div>
    );
  }

  if (!personal) return null;

  const whatsappLink = `https://wa.me/55${personal.telefone.replace(/\D/g, '')}`;

  const fields: { key: keyof PersonalData; label: string }[] = [
    { key: 'nome', label: 'Nome' },
    { key: 'especialidade', label: 'Especialidade' },
    { key: 'cref', label: 'CREF' },
    { key: 'experiencia', label: 'Experiência' },
    { key: 'telefone', label: 'Telefone / WhatsApp' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">
        {isAluno ? 'Meu Personal Trainer' : 'Meu Perfil Profissional'}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 gym-card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{personal.nome}</h2>
                <p className="text-sm text-muted-foreground">{personal.especialidade || 'Especialidade não definida'}</p>
              </div>
            </div>
            
            {!isAluno && (
              !editing ? (
                <button onClick={() => setEditing(true)} className="gym-btn-primary text-sm">
                  Editar
                </button>
              ) : (
                <button onClick={handleSave} className="gym-btn-primary text-sm flex items-center gap-2">
                  <Save className="h-4 w-4" /> Salvar
                </button>
              )
            )}
          </div>

          {saveMsg && <p className="text-green-600 text-sm mb-4">{saveMsg}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(({ key, label }) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">{label}</label>
                {editing ? (
                  <input name={key} type="text" value={personal[key]} onChange={handleChange} className="gym-input" />
                ) : (
                  <p className="text-foreground">{personal[key] || '—'}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="gym-card text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Registro Profissional</h3>
            <p className="text-2xl font-bold text-primary tabular">{personal.cref || '—'}</p>
          </div>

          <div className="gym-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Contato Rápido</h3>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="gym-btn-primary flex items-center justify-center gap-2 text-sm w-full"
              style={{ display: 'flex', textDecoration: 'none', pointerEvents: personal.telefone ? 'auto' : 'none', opacity: personal.telefone ? 1 : 0.5 }}
            >
              <Phone className="h-4 w-4" />
              Chamar no WhatsApp
            </a>
            <p className="text-xs text-muted-foreground text-center mt-2">{personal.telefone || 'Telefone não cadastrado'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
