import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState, type JSX } from 'react';
import { useAuthStore } from './store/authStore';
import api from './api/axios';

import LoginPage from './pages/LoginPage';
import StudentLayout from './components/layout/StudentLayout';
import AdminLayout from './components/layout/AdminLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import TitlesPage from './pages/student/TitlesPage';
import NominationsPage from './pages/student/NominationsPage';
import VotingPage from './pages/student/VotingPage';
import ResultsPage from './pages/student/ResultsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminTitlesPage from './pages/admin/AdminTitlesPage';
import AdminNominationsPage from './pages/admin/AdminNominationsPage';
import AdminFinalizePage from './pages/admin/AdminFinalizePage';
import AdminResultsPage from './pages/admin/AdminResultsPage';
import LoadingSpinner from './components/ui/LoadingSpinner';
import NotFoundPage from './pages/NotFoundPage';

function RequireAuth({ children, role }: { children: JSX.Element; role?: 'admin' | 'student' }) {
  const { user, token } = useAuthStore();
  if (!token) return <Navigate to="/login" replace />;
  if (role && user && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
  }
  return children;
}

export default function App() {
  const { token, setAuth, logout } = useAuthStore();
  const [bootstrapping, setBootstrapping] = useState(true);

  useEffect(() => {
    if (token) {
      api.get('/auth/me')
        .then((res) => setAuth(res.data, token))
        .catch(() => logout())
        .finally(() => setBootstrapping(false));
    } else {
      setBootstrapping(false);
    }
  }, []);

  if (bootstrapping) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-pink-50 via-yellow-50 to-purple-50">
        <LoadingSpinner text="Starting the party..." />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Toaster position="top-center" toastOptions={{
        style: { borderRadius: '16px', fontWeight: 600 },
        success: { icon: '🎉' },
        error: { icon: '😬' },
      }} />
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/student" element={
          <RequireAuth role="student"><StudentLayout /></RequireAuth>
        }>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="titles" element={<TitlesPage />} />
          <Route path="nominations" element={<NominationsPage />} />
          <Route path="vote" element={<VotingPage />} />
          <Route path="results" element={<ResultsPage />} />
        </Route>

        <Route path="/admin" element={
          <RequireAuth role="admin"><AdminLayout /></RequireAuth>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="titles" element={<AdminTitlesPage />} />
          <Route path="nominations" element={<AdminNominationsPage />} />
          <Route path="finalize" element={<AdminFinalizePage />} />
          <Route path="results" element={<AdminResultsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}