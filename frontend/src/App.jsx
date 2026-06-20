import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';

// Import Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Kanban from './pages/Kanban';
import TaskTable from './pages/TaskTable';
import AddTask from './pages/AddTask';
import Team from './pages/Team';
import Calendar from './pages/Calendar';
import Notifications from './pages/Notifications';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0f1c] text-white">
        <span className="w-10 h-10 border-4 border-ocean border-t-transparent rounded-full animate-spin"></span>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  const { token } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={!token ? <Login /> : <Navigate to="/dashboard" replace />} />
      <Route path="/register" element={!token ? <Register /> : <Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
      <Route path="/tasks" element={<ProtectedRoute><Kanban /></ProtectedRoute>} />
      <Route path="/tasks-table" element={<ProtectedRoute><TaskTable /></ProtectedRoute>} />
      <Route path="/tasks-completed" element={<ProtectedRoute><TaskTable /></ProtectedRoute>} />
      <Route path="/tasks-pending" element={<ProtectedRoute><TaskTable /></ProtectedRoute>} />
      <Route path="/tasks-progress" element={<ProtectedRoute><TaskTable /></ProtectedRoute>} />
      <Route path="/my-tasks" element={<ProtectedRoute><TaskTable /></ProtectedRoute>} />
      <Route path="/add-task" element={<ProtectedRoute><AddTask /></ProtectedRoute>} />
      <Route path="/team" element={<ProtectedRoute><Team /></ProtectedRoute>} />
      <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
