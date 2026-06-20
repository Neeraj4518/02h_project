import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, CheckCheck, Inbox, MessageSquare } from 'lucide-react';

const Notifications = () => {
  const { notifications, markNotificationsAsRead } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <Bell size={24} className="text-ocean" />
            <span>Activity & Alerts Feed</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Mentions, task delegations, and status updates regarding your account.
          </p>
        </div>

        <button
          onClick={markNotificationsAsRead}
          className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer text-slate-700 dark:text-slate-300"
        >
          <CheckCheck size={14} />
          <span>Mark All Read</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`glass-panel p-4 rounded-xl border flex items-start space-x-3 transition-all ${
              notif.read 
                ? 'border-white/10 dark:border-white/5 opacity-70' 
                : 'border-ocean/30 bg-ocean/5 shadow-md shadow-ocean/5'
            }`}
          >
            <div className={`p-2 rounded-lg ${notif.read ? 'bg-slate-200 dark:bg-slate-800' : 'bg-ocean/15 text-ocean'}`}>
              <MessageSquare size={16} />
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">{notif.title}</p>
                <span className="text-[9px] text-slate-400 font-mono">
                  {new Date(notif.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{notif.message}</p>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="glass-panel p-12 rounded-2xl border text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
            <Inbox size={40} className="opacity-40 animate-pulse text-ocean" />
            <p className="text-sm font-bold">Your inbox is clear</p>
            <p className="text-xs mt-1">No alerts or task activities logged for your user profile.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Notifications;
