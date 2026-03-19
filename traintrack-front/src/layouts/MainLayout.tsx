import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Dumbbell, PlusCircle, LogOut, Home, User, Settings, Lightbulb, UserCheck, MessageSquare } from 'lucide-react';

export default function MainLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sideLinks = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/treinos', label: 'Treinos', icon: Dumbbell },
    { to: '/novo-treino', label: 'Adicionar Treino', icon: PlusCircle },
    { to: '/sugestoes', label: 'Sugestões', icon: Lightbulb },
    { to: '/personal', label: 'Personal', icon: UserCheck },
    { to: '/mensagens', label: 'Mensagens', icon: MessageSquare },
  ];

  const topLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/perfil', label: 'Perfil', icon: User },
    { to: '/configuracoes', label: 'Configurações', icon: Settings },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top navbar */}
      <header className="bg-card flex items-center justify-between px-6 py-3" style={{ borderBottom: '1px solid hsl(var(--border))' }}>
        <div className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5 text-primary" />
          <span className="font-semibold text-foreground">TrainTrack</span>
        </div>
        <nav className="flex items-center gap-1">
          {topLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${isActive ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
          <button onClick={handleLogout} className="gym-btn-danger flex items-center gap-2 px-3 py-2 text-sm ml-2">
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </nav>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-[240px] bg-card flex flex-col p-5 pt-6" style={{ borderRight: '1px solid hsl(var(--border))' }}>
          <nav className="flex flex-col gap-1">
            {sideLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `gym-nav-link flex items-center gap-3 ${isActive ? 'active' : ''}`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="flex-1 p-10 overflow-y-auto bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
