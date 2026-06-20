import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings as SettingsIcon, Bell, Shield, Moon, Sun, CheckCircle } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useAuth();
  
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [digest, setDigest] = useState('weekly');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      <div className="flex items-center space-x-3">
        <SettingsIcon className="text-ocean" size={30} />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
          <p className="text-xs text-slate-500">Configure visual themes, security parameters, and communication preferences.</p>
        </div>
      </div>

      {saved && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs flex items-center space-x-2 animate-pulse">
          <CheckCircle size={16} />
          <span>System configurations successfully updated!</span>
        </div>
      )}

      {/* Settings Form */}
      <div className="glass-panel p-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg space-y-6">
        
        {/* Theme Preferences */}
        <div>
          <h3 className="text-sm font-bold border-b border-white/15 dark:border-white/5 pb-2 mb-4 flex items-center space-x-2">
            <Moon size={16} className="text-ocean" />
            <span>Display Preferences</span>
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold">Application Theme Mode</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Toggle between dark night theme and standard light theme.</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-ocean to-sunset text-white text-xs font-bold shadow-sm flex items-center space-x-2 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={14} />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon size={14} />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Notifications Configs */}
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <h3 className="text-sm font-bold border-b border-white/15 dark:border-white/5 pb-2 mb-4 flex items-center space-x-2">
              <Bell size={16} className="text-sunset" />
              <span>Workspace Communications</span>
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold">Email Alerts</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Receive reports, audit entries, and assignments in your mailbox.</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 rounded text-ocean focus:ring-ocean accent-ocean cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold">Real-time Push Notifications</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Receive immediate dashboard alerts for mentions or updates.</p>
                </div>
                <input
                  type="checkbox"
                  checked={pushAlerts}
                  onChange={(e) => setPushAlerts(e.target.checked)}
                  className="w-4 h-4 rounded text-ocean focus:ring-ocean accent-ocean cursor-pointer"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold">Weekly Execution Digests</label>
                <select
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                  value={digest}
                  onChange={(e) => setDigest(e.target.value)}
                >
                  <option value="daily" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Daily Summary</option>
                  <option value="weekly" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Weekly Digest</option>
                  <option value="never" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Disable Summary</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security */}
          <div>
            <h3 className="text-sm font-bold border-b border-white/15 dark:border-white/5 pb-2 mb-4 flex items-center space-x-2">
              <Shield size={16} className="text-red-500" />
              <span>Security Protocols</span>
            </h3>
            <div className="flex justify-between items-center bg-red-500/5 p-4 rounded-xl border border-red-500/10">
              <div>
                <p className="text-xs font-bold text-red-500">Security Credentials</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Your sessions expire automatically every 24 hours. Password encryption is powered by bcrypt.</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-ocean hover:bg-ocean/90 text-white text-xs font-bold shadow-md cursor-pointer"
          >
            Save Preferences
          </button>
        </form>

      </div>

    </div>
  );
};

export default Settings;
