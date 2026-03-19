import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Configurações</h1>
      <div className="gym-card max-w-lg">
        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="h-5 w-5 text-muted-foreground" />
          <p className="text-muted-foreground">Configurações do aplicativo em breve.</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid hsl(var(--border))' }}>
            <span className="text-sm text-foreground">Unidade de peso</span>
            <span className="text-sm text-muted-foreground">kg</span>
          </div>
          <div className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid hsl(var(--border))' }}>
            <span className="text-sm text-foreground">Idioma</span>
            <span className="text-sm text-muted-foreground">Português (BR)</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-foreground">Versão</span>
            <span className="text-sm text-muted-foreground">1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
