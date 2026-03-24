import { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { api } from '../services/api';

export type UserRole = 'aluno' | 'personal';

interface AuthUser {
  token: string;
  role: UserRole;
  email: string;
  nome: string;
  _id: string;
}

interface AuthContextData {
  signed: boolean;
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (data: {
    nome: string;
    email: string;
    senha: string;
    role: UserRole;
    peso?: number;
    altura?: number;
    idade?: number;
  }) => Promise<void>;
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

  const login = async (email: string, password: string, role: UserRole) => {
    const data = await api.login({ email, senha: password });
    const authUser: AuthUser = {
      token: data.token,
      role: data.role || role,
      email: data.email,
      nome: data.nome,
      _id: data._id,
    };
    localStorage.setItem('@TrainTrack:auth', JSON.stringify(authUser));
    setUser(authUser);
  };

  const register = async (registerData: {
    nome: string;
    email: string;
    senha: string;
    role: UserRole;
    peso?: number;
    altura?: number;
    idade?: number;
  }) => {
    const data = await api.register(registerData);
    const authUser: AuthUser = {
      token: data.token,
      role: data.role || registerData.role,
      email: data.email,
      nome: data.nome,
      _id: data._id,
    };
    localStorage.setItem('@TrainTrack:auth', JSON.stringify(authUser));
    setUser(authUser);
  };

  const logout = () => {
    localStorage.removeItem('@TrainTrack:auth');
    localStorage.removeItem('@TrainTrack:profile');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ signed: !!user, user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
