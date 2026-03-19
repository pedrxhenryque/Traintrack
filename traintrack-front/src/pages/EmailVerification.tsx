import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export default function EmailVerification() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="gym-card-elevated w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Mail className="h-8 w-8 text-primary" />
          </div>
        </div>

        <h1 className="text-xl font-bold text-foreground mb-2">Verifique seu Email</h1>
        <p className="text-muted-foreground text-sm mb-6">
          Enviamos um link de confirmação para o seu email. Acesse sua caixa de entrada e clique no link para ativar sua conta.
        </p>

        <div className="gym-card mb-6 flex items-start gap-3 text-left" style={{ borderLeft: '4px solid hsl(var(--primary))' }}>
          <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Próximos passos:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Abra seu email</li>
              <li>Clique no link de confirmação</li>
              <li>Volte e faça login</li>
            </ol>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-4">
          Não recebeu? Verifique a pasta de spam ou lixo eletrônico.
        </p>

        <button
          onClick={() => navigate('/login')}
          className="gym-btn-primary flex items-center justify-center gap-2 w-full"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o Login
        </button>
      </div>
    </div>
  );
}
