import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import MainLayout from "./layouts/MainLayout";
import PersonalLayout from "./layouts/PersonalLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import WorkoutList from "./pages/WorkoutList";
import WorkoutForm from "./pages/WorkoutForm";
import Profile from "./pages/Profile";
import SettingsPage from "./pages/SettingsPage";
import SugestoesTreino from "./pages/SugestoesTreino";
import PersonalProfile from "./pages/PersonalProfile";
import MensagensPersonal from "./pages/MensagensPersonal";
import EmailVerification from "./pages/EmailVerification";
import PersonalDashboard from "./pages/personal/PersonalDashboard";
import AlunosList from "./pages/personal/AlunosList";
import AlunoDetail from "./pages/personal/AlunoDetail";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { ReactNode } from "react";

const PrivateRoute = ({ children, role }: { children: ReactNode; role?: 'aluno' | 'personal' }) => {
  const { signed, loading, user } = useAuth();
  if (loading) return null;
  if (!signed) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to={user?.role === 'personal' ? '/personal-dashboard' : '/'} />;
  return <>{children}</>;
};

const App = () => (
  <AuthProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/verificar-email" element={<EmailVerification />} />

        {/* Rotas do Aluno */}
        <Route path="/" element={<PrivateRoute role="aluno"><MainLayout /></PrivateRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="treinos" element={<WorkoutList />} />
          <Route path="novo-treino" element={<WorkoutForm />} />
          <Route path="sugestoes" element={<SugestoesTreino />} />
          <Route path="personal" element={<PersonalProfile />} />
          <Route path="mensagens" element={<MensagensPersonal />} />
          <Route path="perfil" element={<Profile />} />
          <Route path="configuracoes" element={<SettingsPage />} />
        </Route>

        {/* Rotas do Personal */}
        <Route path="/personal-dashboard" element={<PrivateRoute role="personal"><PersonalLayout /></PrivateRoute>}>
          <Route index element={<PersonalDashboard />} />
          <Route path="alunos" element={<AlunosList />} />
          <Route path="alunos/:id" element={<AlunoDetail />} />
          <Route path="meu-perfil" element={<PersonalProfile />} />
          <Route path="configuracoes" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
