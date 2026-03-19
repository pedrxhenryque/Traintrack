import { createContext, useState, useContext, useEffect, ReactNode } from 'react';

export type UserRole = 'aluno' | 'personal';

interface AuthUser {
  token: string;
  role: UserRole;
  email: string;
}

interface AuthContextData {
  signed: boolean;
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('@TrainTrack:auth');
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  const login = async (email: string, _password: string, role: UserRole) => {
    await new Promise(res => setTimeout(res, 500));
    const authUser: AuthUser = { token: 'mock-jwt-token', role, email };
    localStorage.setItem('@TrainTrack:auth', JSON.stringify(authUser));
    setUser(authUser);
  };

  const logout = () => {
    localStorage.removeItem('@TrainTrack:auth');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ signed: !!user, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
