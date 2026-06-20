import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Key, Mail, AlertTriangle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials or server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (quickEmail, quickPassword) => {
    setError('');
    setLoading(true);
    try {
      await login(quickEmail, quickPassword);
      navigate('/dashboard');
    } catch (err) {
      setError('Quick login failed. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-170px)] flex flex-col justify-center items-center px-4">
      <div className="glass-panel w-full max-w-md p-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-2xl relative overflow-hidden">
        {/* Decorative subtle glows */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-ocean/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-sunset/20 rounded-full blur-3xl"></div>

        <div className="text-center mb-8 relative">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-ocean to-sunset bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Log in to manage your high-performance team tasks
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center space-x-2">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Mail size={18} />
              </span>
              <input
                type="email"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-sm transition-all"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Key size={18} />
              </span>
              <input
                type="password"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-sm transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-ocean to-sunset text-white text-sm font-bold shadow-lg shadow-ocean/20 hover:opacity-90 active:scale-98 transition-all flex justify-center items-center space-x-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <LogIn size={18} />
                <span>Log In</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Logins for Testing */}
        <div className="mt-8 pt-6 border-t border-white/15 dark:border-white/5 relative">
          <p className="text-xs font-semibold text-center text-slate-400 mb-3 uppercase tracking-wider">Quick Accounts (Demo)</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('admin@ocean.com', 'admin123')}
              className="py-2 px-3 rounded-lg bg-ocean/10 hover:bg-ocean/20 border border-ocean/20 text-ocean text-xs font-bold transition-all text-center"
            >
              Sarah (Admin)
            </button>
            <button
              onClick={() => handleQuickLogin('dev@ocean.com', 'dev123')}
              className="py-2 px-3 rounded-lg bg-sunset/10 hover:bg-sunset/20 border border-sunset/20 text-sunset text-xs font-bold transition-all text-center"
            >
              Alex (Developer)
            </button>
          </div>
        </div>

        <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-6 relative">
          Don't have an account?{' '}
          <Link to="/register" className="text-ocean font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
