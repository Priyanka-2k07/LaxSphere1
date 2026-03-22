import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './layouts/DashboardLayout';
import RoleSelect from './pages/RoleSelect';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdvocateDashboard from './pages/advocate/AdvocateDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import ClientDashboard from './pages/client/ClientDashboard';

function AdvocateShell() {
  return <DashboardLayout role="advocate"><AdvocateDashboard /></DashboardLayout>;
}
function StudentShell() {
  return <DashboardLayout role="student"><StudentDashboard /></DashboardLayout>;
}
function ClientShell() {
  return <DashboardLayout role="client"><ClientDashboard /></DashboardLayout>;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleSelect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/advocate" element={<AdvocateShell />} />
          <Route path="/advocate/*" element={<AdvocateShell />} />
          <Route path="/student" element={<StudentShell />} />
          <Route path="/student/*" element={<StudentShell />} />
          <Route path="/client" element={<ClientShell />} />
          <Route path="/client/*" element={<ClientShell />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
