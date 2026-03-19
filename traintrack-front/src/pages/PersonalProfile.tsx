import { User, Phone, Award } from 'lucide-react';

interface PersonalData {
  nome: string;
  especialidade: string;
  cref: string;
  experiencia: string;
  telefone: string;
  foto: string;
}

const defaultPersonal: PersonalData = {
  nome: 'Carlos Oliveira',
  especialidade: 'Musculação e Funcional',
  cref: '012345-G/SP',
  experiencia: '8 anos',
  telefone: '(11) 99999-9999',
  foto: '',
};

export default function PersonalProfile() {
  const saved = localStorage.getItem('@TrainTrack:personal');
  const personal: PersonalData = saved ? JSON.parse(saved) : defaultPersonal;

  const whatsappLink = `https://wa.me/55${personal.telefone.replace(/\D/g, '')}`;

  const fields: { key: keyof PersonalData; label: string }[] = [
    { key: 'nome', label: 'Nome' },
    { key: 'cref', label: 'CREF' },
    { key: 'telefone', label: 'Telefone / WhatsApp' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Meu Personal Trainer</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 gym-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{personal.nome}</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(({ key, label }) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-muted-foreground">{label}</label>
                <p className="text-foreground">{personal[key]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="gym-card text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Registro Profissional</h3>
            <p className="text-2xl font-bold text-primary tabular">{personal.cref}</p>
          </div>

          <div className="gym-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Contato Rápido</h3>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="gym-btn-primary flex items-center justify-center gap-2 text-sm w-full"
              style={{ display: 'flex', textDecoration: 'none' }}
            >
              <Phone className="h-4 w-4" />
              Chamar no WhatsApp
            </a>
            <p className="text-xs text-muted-foreground text-center mt-2">{personal.telefone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
