import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Award, Shield, Cpu, HelpCircle } from 'lucide-react';

const Team = () => {
  const { team } = useAuth();

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Shield size={16} className="text-red-500" />;
      case 'manager': return <Award size={16} className="text-amber-500" />;
      case 'developer': return <Cpu size={16} className="text-ocean" />;
      default: return <HelpCircle size={16} className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
        <h1 className="text-2xl font-bold flex items-center space-x-2">
          <Users size={26} className="text-ocean" />
          <span>Workspace Team Roster</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Roster tracking active developers, product managers, and access configurations.
        </p>
      </div>

      {/* Roster Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member) => (
          <div 
            key={member.id || member.userId} 
            className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg text-center flex flex-col items-center hover-scale"
          >
            <img 
              src={member.avatar} 
              alt={member.name} 
              className="w-16 h-16 rounded-full border-2 border-ocean/30 bg-white/20 mb-3"
            />
            
            <h3 className="font-bold text-sm">{member.name}</h3>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{member.email}</p>
            <p className="text-xs text-slate-500 mt-1 font-semibold capitalize">{member.title}</p>
            
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mt-2">
              {member.department}
            </span>

            <div className="w-full border-t border-white/10 dark:border-white/5 mt-4 pt-4 flex items-center justify-between text-xs">
              <span className="flex items-center space-x-1 capitalize text-[10px] font-bold text-slate-700 dark:text-slate-300">
                {getRoleIcon(member.role)}
                <span>{member.role}</span>
              </span>
              
              <div className="text-right">
                <span className="font-black text-ocean text-sm">{member.productivity}%</span>
                <p className="text-[9px] text-slate-400">Productivity</p>
              </div>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1 rounded-full overflow-hidden mt-3">
              <div 
                className="h-full bg-gradient-to-r from-ocean to-sunset" 
                style={{ width: `${member.productivity}%` }}
              ></div>
            </div>

            <div className="text-left w-full mt-3 text-[10px] text-slate-500 flex justify-between">
              <span>Status:</span>
              <span className="font-bold text-emerald-500">{member.status || 'Active'}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Team;
