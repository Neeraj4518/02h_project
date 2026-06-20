import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Legend, LineChart, Line } from 'recharts';
import { BarChart3, TrendingUp, ShieldAlert, Award } from 'lucide-react';

const Analytics = () => {
  const { tasks, team } = useAuth();

  const taskDates = tasks.map(t => t.createdAt.split('T')[0]).sort();
  const uniqueDates = [...new Set(taskDates)];
  const trendData = uniqueDates.map(date => ({
    date: date.substring(5),
    created: tasks.filter(t => t.createdAt.startsWith(date)).length,
    completed: tasks.filter(t => t.createdAt.startsWith(date) && t.status === 'completed').length
  }));

  const priorityMatrix = ['Low', 'Medium', 'High', 'Critical'].map(p => ({
    priority: p,
    Pending: tasks.filter(t => t.priority === p && t.status === 'pending').length,
    'In Progress': tasks.filter(t => t.priority === p && t.status === 'in-progress').length,
    Completed: tasks.filter(t => t.priority === p && t.status === 'completed').length
  }));

  const performanceData = team.map(member => ({
    name: member.name ? member.name.split(' ')[0] : 'User',
    productivity: member.productivity,
    completed: member.tasksCompleted
  }));

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center space-x-3">
          <BarChart3 className="text-ocean" size={32} />
          <span>Deep-Dive Performance Analytics</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
          Real-time intelligence dashboard showing pipeline velocities, resolution matrices, and team workload trends.
        </p>
      </div>

      {/* Primary Trend Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Task Velocity Area Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <TrendingUp size={20} className="text-ocean" />
            <span>Task Velocity & Volume Trend</span>
          </h3>
          <div className="h-72">
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#888888" fontSize={11} />
                  <YAxis stroke="#888888" fontSize={11} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(10, 15, 28, 0.85)', 
                      border: 'none', 
                      borderRadius: '10px',
                      color: '#fff' 
                    }} 
                  />
                  <Legend />
                  <Area type="monotone" dataKey="created" name="Tasks Created" stroke="#f97316" fillOpacity={1} fill="url(#colorCreated)" strokeWidth={2} />
                  <Area type="monotone" dataKey="completed" name="Tasks Completed" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorCompleted)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">No date markers found yet.</div>
            )}
          </div>
        </div>

        {/* Priority Status Stacked Bar Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <ShieldAlert size={20} className="text-red-500" />
            <span>Priority Status Matrix</span>
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityMatrix} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="priority" stroke="#888888" fontSize={11} />
                <YAxis stroke="#888888" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 15, 28, 0.85)', 
                    border: 'none', 
                    borderRadius: '10px',
                    color: '#fff' 
                  }} 
                />
                <Legend />
                <Bar dataKey="Pending" fill="#f59e0b" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="In Progress" fill="#0ea5e9" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Completed" fill="#10b981" stackId="a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Team Productivity Comparison */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-2">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <Award size={20} className="text-yellow-500" />
            <span>Productivity vs Completed Tasks Correlation</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} />
                <YAxis yAxisId="left" stroke="#0ea5e9" fontSize={12} label={{ value: 'Productivity %', angle: -90, position: 'insideLeft', offset: -10 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={12} label={{ value: 'Tasks Done', angle: 90, position: 'insideRight', offset: -10 }} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 15, 28, 0.85)', 
                    border: 'none', 
                    borderRadius: '10px',
                    color: '#fff' 
                  }} 
                />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="productivity" name="Productivity Rate (%)" stroke="#0ea5e9" strokeWidth={3} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="completed" name="Completed Count" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workspace Summary Insights */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-3">AI Workspace Insights</h3>
            <div className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                🟢 <strong className="text-emerald-500 font-bold">Velocity:</strong> Task completion is up by 12% compared to last week, driven by UX platform updates.
              </p>
              <p>
                🟠 <strong className="text-sunset font-bold">Risk Factor:</strong> There are {tasks.filter(t => t.priority === 'Critical' && t.status !== 'completed').length} uncompleted <strong className="text-red-500">Critical</strong> tasks. Immediate triage is recommended.
              </p>
              <p>
                🔵 <strong className="text-ocean font-bold">Team Workload:</strong> Developer Alex Sunset has active assignments. Check tasks table to balance loads.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 dark:border-white/5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">System Rating: Highly Efficient</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Analytics;
