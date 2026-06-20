import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Key, Mail, User, AlertTriangle, Shield } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('developer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Check details or backend server connection.');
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
            Create Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Join the Floating Ocean collaboration workspace
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center space-x-2">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <User size={18} />
              </span>
              <input
                type="text"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-sm transition-all"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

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
                placeholder="john@example.com"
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

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Workspace Role
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Shield size={18} />
              </span>
              <select
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-sm transition-all capitalize"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="developer" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Developer</option>
                <option value="manager" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Manager</option>
                <option value="guest" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Guest / Observer</option>
                <option value="admin" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Admin</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-ocean to-sunset text-white text-sm font-bold shadow-lg shadow-ocean/20 hover:opacity-90 active:scale-98 transition-all flex justify-center items-center space-x-2 mt-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-6 relative">
          Already have an account?{' '}
          <Link to="/login" className="text-ocean font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
