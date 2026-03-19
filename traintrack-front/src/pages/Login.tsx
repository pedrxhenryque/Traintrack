import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Dumbbell, Eye, EyeOff, UserCheck, User } from 'lucide-react';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<UserRole>('aluno');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Preencha email e senha');
      return;
    }

    if (isSignup && role === 'aluno' && (!nome || !idade || !altura || !peso)) {
      setError('Preencha todos os campos');
      return;
    }

    if (isSignup && role === 'personal' && !nome) {
      setError('Preencha o nome');
      return;
    }

    setLoading(true);
    try {
      if (isSignup) {
        if (role === 'aluno') {
          localStorage.setItem('@TrainTrack:profile', JSON.stringify({ nome, idade, email, altura, peso }));
        } else {
          localStorage.setItem('@TrainTrack:personal', JSON.stringify({
            nome,
            especialidade: '',
            cref: '',
            experiencia: '',
            telefone: '',
            foto: '',
          }));
        }
      }
      await login(email, password, role);
      if (isSignup) {
        navigate('/verificar-email');
      } else {
        navigate(role === 'personal' ? '/personal-dashboard' : '/');
      }
    } catch {
      setError(isSignup ? 'Erro ao criar conta. Tente novamente.' : 'Erro ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="gym-card-elevated w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Dumbbell className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">TrainTrack</h1>
        </div>

        {/* Role toggle */}
        <div className="flex rounded-lg overflow-hidden mb-6" style={{ border: '1px solid hsl(var(--border))' }}>
          <button
            type="button"
            onClick={() => setRole('aluno')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors ${
              role === 'aluno'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            <User className="h-4 w-4" /> Aluno
          </button>
          <button
            type="button"
            onClick={() => setRole('personal')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors ${
              role === 'personal'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            <UserCheck className="h-4 w-4" /> Personal
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground">Nome</label>
              <input type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="Seu nome" className="gym-input" />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" className="gym-input" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Senha</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="gym-input pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {isSignup && role === 'aluno' && (
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground">Idade</label>
                <input type="number" value={idade} onChange={e => setIdade(e.target.value)} placeholder="25" className="gym-input" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground">Altura (cm)</label>
                <input type="number" value={altura} onChange={e => setAltura(e.target.value)} placeholder="175" className="gym-input" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground">Peso (kg)</label>
                <input type="number" value={peso} onChange={e => setPeso(e.target.value)} placeholder="78" className="gym-input" />
              </div>
            </div>
          )}
          {error && <p className="text-destructive text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="gym-btn-primary mt-2">
            {loading ? (isSignup ? 'Criando conta...' : 'Entrando...') : (isSignup ? 'Criar Conta' : 'Entrar')}
          </button>
          <p className="text-sm text-center text-muted-foreground mt-2">
            {isSignup ? 'Já tem uma conta?' : 'Não tem uma conta?'}{' '}
            <button type="button" onClick={() => { setIsSignup(!isSignup); setError(''); }} className="text-primary hover:underline font-medium">
              {isSignup ? 'Fazer login' : 'Cadastre-se'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
