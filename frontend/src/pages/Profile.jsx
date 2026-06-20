import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Award, CheckCircle2, Circle, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, tasks } = useAuth();
  
  const [displayName, setDisplayName] = useState(user?.name || '');
  const [avatarSeed, setAvatarSeed] = useState(user?.name || 'ocean');
  const [saved, setSaved] = useState(false);

  const myTasks = tasks.filter(t => t.assigneeId === user?.id);
  const myTotal = myTasks.length;
  const myCompleted = myTasks.filter(t => t.status === 'completed').length;
  const myInProgress = myTasks.filter(t => t.status === 'in-progress').length;
  const myPending = myTasks.filter(t => t.status === 'pending').length;
  
  const completionRate = myTotal > 0 ? Math.round((myCompleted / myTotal) * 100) : 100;

  const handleUpdate = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold tracking-tight">User Roster & Profile</h1>
        <p className="text-xs text-slate-500">Manage user settings and personal performance telemetry.</p>
      </div>

      {saved && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs flex items-center space-x-2 animate-pulse">
          <CheckCircle2 size={16} />
          <span>Profile metrics updated successfully!</span>
        </div>
      )}

      {/* Roster & Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg text-center flex flex-col items-center">
          <div className="relative mb-4">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`} 
              alt={user?.name}
              className="w-24 h-24 rounded-full border-2 border-ocean bg-white/25 shadow-md"
            />
            <span className="absolute bottom-1 right-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500 text-white border border-white dark:border-bg-dark capitalize">
              {user?.status || 'Active'}
            </span>
          </div>

          <h2 className="text-lg font-bold">{displayName}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 capitalize font-medium">{user?.title || user?.role}</p>

          <div className="w-full border-t border-white/15 dark:border-white/5 my-4 pt-4 space-y-2 text-xs text-left">
            <div className="flex items-center space-x-2">
              <Mail size={14} className="text-slate-400" />
              <span className="truncate">{user?.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award size={14} className="text-slate-400" />
              <span className="capitalize font-bold text-ocean">Role: {user?.role}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full space-y-1.5 text-left pt-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Task Completion Rate</span>
              <span>{completionRate}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-ocean to-sunset transition-all duration-500" 
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Workload Metrics & Roster Details */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-2 space-y-6">
          
          <div>
            <h3 className="text-sm font-bold border-b border-white/15 dark:border-white/5 pb-2 mb-4">Personal Workload Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                <CheckCircle2 className="mx-auto text-emerald-500 mb-1.5" size={20} />
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Completed</p>
                <p className="text-2xl font-black text-emerald-500">{myCompleted}</p>
              </div>

              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
                <Circle className="mx-auto text-blue-500 mb-1.5 animate-spin" size={20} />
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">In Progress</p>
                <p className="text-2xl font-black text-blue-500">{myInProgress}</p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
                <AlertCircle className="mx-auto text-amber-500 mb-1.5" size={20} />
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Pending</p>
                <p className="text-2xl font-black text-amber-500">{myPending}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleUpdate} className="space-y-4">
            <h3 className="text-sm font-bold border-b border-white/15 dark:border-white/5 pb-2">Profile Customization</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Display Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Avatar Seed (Dicebear)</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                  value={avatarSeed}
                  onChange={(e) => setAvatarSeed(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-ocean hover:bg-ocean/90 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              Update Profile Details
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};

export default Profile;
