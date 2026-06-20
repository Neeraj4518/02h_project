import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CheckSquare, Clock, AlertCircle, ListTodo, Users, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { tasks, team, user } = useAuth();
  const navigate = useNavigate();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const overdueTasks = tasks.filter(t => t.status !== 'completed' && t.dueDate < todayStr).length;

  const statusData = [
    { name: 'Completed', value: completedTasks, color: '#10b981' },
    { name: 'In Progress', value: inProgressTasks, color: '#0ea5e9' },
    { name: 'Pending', value: pendingTasks, color: '#f59e0b' }
  ].filter(d => d.value > 0);

  const priorities = ['Low', 'Medium', 'High', 'Critical'];
  const priorityData = priorities.map(p => ({
    name: p,
    count: tasks.filter(t => t.priority === p).length
  }));

  const categories = [...new Set(tasks.map(t => t.category || 'General'))];
  const categoryData = categories.map(c => ({
    name: c,
    completed: tasks.filter(t => t.category === c && t.status === 'completed').length,
    total: tasks.filter(t => t.category === c).length
  }));

  const metrics = [
    { label: 'Total Tasks', value: totalTasks, icon: ListTodo, color: 'text-ocean bg-ocean/10 border-ocean/20' },
    { label: 'Completed Tasks', value: completedTasks, icon: CheckSquare, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
    { label: 'Pending / Progress', value: pendingTasks + inProgressTasks, icon: Clock, color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
    { label: 'Overdue Tasks', value: overdueTasks, icon: AlertCircle, color: 'text-red-500 bg-red-500/10 border-red-500/20' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Hello, <span className="text-gradient-ocean-sunset">{user?.name}</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            Here's the visual health of your active workspace today. You have {overdueTasks} overdue items.
          </p>
        </div>
        <button
          onClick={() => navigate('/add-task')}
          className="mt-4 md:mt-0 px-5 py-2.5 rounded-full bg-gradient-to-r from-ocean to-sunset text-white text-sm font-bold shadow-md hover:opacity-90 active:scale-98 transition-all shrink-0"
        >
          + Create New Task
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((card, i) => {
          const Icon = card.icon;
          return (
            <div 
              key={i}
              className={`glass-panel p-5 rounded-2xl border flex items-center justify-between shadow-sm hover-scale`}
            >
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{card.label}</p>
                <p className="text-3xl font-black">{card.value}</p>
              </div>
              <div className={`p-3 rounded-xl border ${card.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Task Status Distribution (Pie) */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <TrendingUp size={20} className="text-ocean" />
            <span>Task Status Distribution</span>
          </h3>
          <div className="h-64 flex justify-center items-center">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="55%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(10, 15, 28, 0.8)', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#fff' 
                    }} 
                  />
                  <Legend layout="vertical" align="right" verticalAlign="middle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">No active tasks to map.</p>
            )}
          </div>
        </div>

        {/* Task Priorities Breakdown (Bar) */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <ListTodo size={20} className="text-sunset" />
            <span>Tasks by Priority Level</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ 
                    background: 'rgba(10, 15, 28, 0.8)', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#fff' 
                  }} 
                />
                <Bar dataKey="count" fill="url(#oceanGrad)" radius={[4, 4, 0, 0]}>
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Critical' ? '#ef4444' : entry.name === 'High' ? '#f97316' : entry.name === 'Medium' ? '#0ea5e9' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
      </div>

      {/* Team Roster summary and Category breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Category Completion Rates */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-2">
          <h3 className="text-lg font-bold mb-4">Task Categories Progress</h3>
          <div className="h-60">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} />
                  <YAxis stroke="#888888" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(10, 15, 28, 0.8)', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#fff' 
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="total" name="Total Tasks" fill="#0ea5e9" opacity={0.6} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                Create tasks to map progress.
              </div>
            )}
          </div>
        </div>

        {/* Workspace Leaderboard */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <Users size={20} className="text-ocean" />
            <span>Team Productivity</span>
          </h3>
          <div className="space-y-4 overflow-y-auto max-h-60 pr-1">
            {team.map((member) => (
              <div key={member.id || member.userId} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full bg-white/20 border border-ocean/30" />
                  <div>
                    <p className="text-xs font-semibold">{member.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{member.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-ocean">{member.productivity}%</span>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400">{member.tasksCompleted} done</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SVG Gradients for Recharts */}
      <svg className="h-0 w-0 absolute">
        <defs>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
      </svg>
      
    </div>
  );
};

export default Dashboard;
