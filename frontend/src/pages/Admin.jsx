import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Shield, Server, Terminal, Users, Cpu, Activity, Database, CheckCircle } from 'lucide-react';

const Admin = () => {
  const { user, team, triggerRefresh } = useAuth();
  
  const [health, setHealth] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      setLoading(false);
      return;
    }

    const fetchAdminData = async () => {
      try {
        const [healthRes, logsRes] = await Promise.all([
          api.get('/admin/health'),
          api.get('/admin/logs')
        ]);
        setHealth(healthRes.data);
        setLogs(logsRes.data);
      } catch (err) {
        setError('Failed to fetch administrative data logs.');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [user, successMsg]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.put(`/admin/users/${userId}/role`, { role: newRole });
      setSuccessMsg(`User role updated: ${res.data.user.name} is now ${res.data.user.role}`);
      triggerRefresh();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert('Failed to update user role.');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-4">
        <Shield size={64} className="mx-auto text-red-500 animate-bounce" />
        <h1 className="text-3xl font-extrabold tracking-tight text-red-500">Access Denied</h1>
        <p className="text-sm text-slate-500">
          This system administrative panel is protected by Role-Based Access Control (RBAC). 
          Only accounts with the `admin` role are permitted to view audit logs or system parameters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
        <h1 className="text-2xl font-bold flex items-center space-x-2">
          <Shield size={26} className="text-red-500" />
          <span>System Administration Dashboard (RBAC)</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Monitor system metrics, update member privileges, and review immutable audit execution trails.
        </p>
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs flex items-center space-x-2 animate-pulse">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Grid: Health Monitor & Team Management */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* System Health */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-1 space-y-4">
          <h3 className="text-sm font-bold flex items-center space-x-1.5 border-b border-white/15 dark:border-white/5 pb-2">
            <Server size={16} className="text-ocean" />
            <span>Infrastructure Health</span>
          </h3>
          
          {health ? (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">DB Link:</span>
                <span className="font-bold text-emerald-500 flex items-center space-x-1">
                  <Database size={12} />
                  <span>{health.databaseConnection}</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Server Status:</span>
                <span className="font-bold text-emerald-500 flex items-center space-x-1">
                  <Activity size={12} />
                  <span>{health.status}</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Server Uptime:</span>
                <span className="font-bold">{health.uptime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">RAM Heap Used:</span>
                <span className="font-bold">{health.memoryUsedMB} MB</span>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center space-x-1">
                    <Cpu size={12} />
                    <span>CPU Velocity load:</span>
                  </span>
                  <span className="font-bold">{health.cpuUsagePercent}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-ocean transition-all duration-300"
                    style={{ width: `${health.cpuUsagePercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400">Loading infrastructure data...</p>
          )}
        </div>

        {/* User Role Privileges Manager */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-2 space-y-4">
          <h3 className="text-sm font-bold flex items-center space-x-1.5 border-b border-white/15 dark:border-white/5 pb-2">
            <Users size={16} className="text-sunset" />
            <span>Workspace Roster & RBAC Manager</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/15 dark:border-white/5 text-slate-500 dark:text-slate-400">
                  <th className="py-2">User Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2 text-right">Access Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {team.map(member => (
                  <tr key={member.id}>
                    <td className="py-2.5 font-bold flex items-center space-x-1.5">
                      <img src={member.avatar} alt="avatar" className="w-5 h-5 rounded-full" />
                      <span>{member.name}</span>
                    </td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400">{member.email}</td>
                    <td className="py-2.5 text-right">
                      <select
                        className="px-2 py-0.5 rounded border border-white/20 bg-white/25 dark:bg-black/15 text-[10px] focus:outline-none focus:ring-1 focus:ring-ocean text-slate-900 dark:text-slate-100"
                        value={member.role}
                        onChange={(e) => handleRoleChange(member.id, e.target.value)}
                      >
                        <option value="developer" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Developer</option>
                        <option value="manager" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Manager</option>
                        <option value="guest" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Guest</option>
                        <option value="admin" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Audit Log Console */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg space-y-4">
        <h3 className="text-sm font-bold flex items-center space-x-1.5 border-b border-white/15 dark:border-white/5 pb-2">
          <Terminal size={16} className="text-red-400 animate-pulse" />
          <span>Immutable Audit Logs</span>
        </h3>

        <div className="bg-black/95 dark:bg-black/85 text-slate-300 font-mono text-[10px] p-4 rounded-xl h-64 overflow-y-auto space-y-2 border border-white/5">
          {logs.map((log) => (
            <div key={log.id} className="leading-relaxed hover:bg-white/5 px-2 py-0.5 rounded transition-colors">
              <span className="text-slate-500 mr-2">[{log.timestamp.substring(11, 19)}]</span>
              <span className="text-ocean font-semibold mr-2">{log.action}</span>
              <span className="text-slate-400 mr-2">by {log.userName}</span>
              <span className="text-amber-400">({log.details})</span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-center text-slate-500 py-12">No audit trails recorded.</div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Admin;
