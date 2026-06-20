import React, { useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Sun, Moon, LogOut, Bell, Shield, LayoutDashboard, BarChart3, 
  Kanban, Table, CheckSquare, Clock, Play, UserCheck, 
  PlusCircle, Settings, Download, Users, Calendar, User
} from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const { user, logout, theme, toggleTheme, unreadNotifsCount } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/tasks', label: 'Kanban Board', icon: Kanban },
    { path: '/tasks-table', label: 'Tasks Table', icon: Table },
    { path: '/tasks-completed', label: 'Completed', icon: CheckSquare },
    { path: '/tasks-pending', label: 'Pending', icon: Clock },
    { path: '/tasks-progress', label: 'In Progress', icon: Play },
    { path: '/my-tasks', label: 'My Tasks', icon: UserCheck },
    { path: '/add-task', label: 'Create Task', icon: PlusCircle },
    { path: '/team', label: 'Team', icon: Users },
    { path: '/calendar', label: 'Calendar', icon: Calendar },
    { path: '/notifications', label: `Notifications (${unreadNotifsCount})`, icon: Bell },
    { path: '/reports', label: 'Reports & Export', icon: Download },
    { path: '/settings', label: 'Settings', icon: Settings },
    { path: '/profile', label: 'Profile', icon: User },
    ...(user?.role === 'admin' ? [{ path: '/admin', label: 'Admin Panel', icon: Shield }] : [])
  ];

  return (
    <div className="min-h-screen bg-[#f0f9ff] dark:bg-[#0a0f1c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* Mega Header Navigation */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/20 dark:border-white/10 shadow-lg select-none backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <Link to="/dashboard" className="flex items-center space-x-2">
              <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-ocean to-sunset bg-clip-text text-transparent tracking-tight">
                FLOATING OCEAN
              </span>
            </Link>

            {/* Profile & Actions */}
            <div className="flex items-center space-x-2 md:space-x-4">
              
              {/* Notification Badge */}
              <button 
                onClick={() => navigate('/notifications')} 
                className="relative p-2 rounded-full glass-pill hover:text-ocean transition-colors duration-200"
              >
                <Bell size={20} />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunset opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-sunset"></span>
                  </span>
                )}
              </button>

              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full glass-pill hover:text-ocean transition-colors duration-200"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? <Sun size={20} className="text-orange-400" /> : <Moon size={20} className="text-slate-700" />}
              </button>

              {/* User Avatar Pill */}
              <div 
                className="flex items-center space-x-2 glass-pill pl-2 pr-3 py-1 cursor-pointer hover:border-ocean/40 transition-colors"
                onClick={() => navigate('/profile')}
              >
                <img 
                  src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'} 
                  alt={user?.name} 
                  className="w-8 h-8 rounded-full border border-ocean bg-white/20"
                />
                <div className="hidden md:block text-left">
                  <p className="text-xs font-semibold leading-tight">{user?.name}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize">{user?.role}</p>
                </div>
              </div>

              {/* Logout */}
              <button 
                onClick={logout} 
                className="p-2 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors duration-200"
                title="Logout"
              >
                <LogOut size={20} />
              </button>

            </div>
          </div>
          
          {/* Scrollable Pill Navigation Menu */}
          <div className="relative py-2 border-t border-white/10 dark:border-white/5 flex items-center">
            {/* Scroll masks */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#f0f9ff]/80 dark:from-[#0a0f1c]/80 to-transparent pointer-events-none z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#f0f9ff]/80 dark:from-[#0a0f1c]/80 to-transparent pointer-events-none z-10"></div>

            <div 
              ref={scrollRef}
              className="flex w-full items-center space-x-2 overflow-x-auto py-1 scroll-smooth no-scrollbar scrollbar-none px-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap border shrink-0 ${
                      isActive 
                        ? 'bg-gradient-to-r from-ocean to-sunset text-white border-transparent shadow-md shadow-ocean/20 font-bold' 
                        : 'glass-pill border-white/20 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:text-ocean dark:hover:text-ocean hover:border-ocean/30'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Page Area */}
      <main className="max-w-7xl mx-auto px-4 py-6 min-h-[calc(100vh-170px)]">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </main>
      
      {/* Premium Footer */}
      <footer className="py-6 border-t border-white/10 dark:border-white/5 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>© 2026 Floating Ocean SaaS. Enterprise-Grade Agile Dashboard System. Running local db.json store.</p>
      </footer>
    </div>
  );
};

export default Layout;
