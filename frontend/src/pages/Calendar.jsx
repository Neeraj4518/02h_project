import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Calendar = () => {
  const { tasks } = useAuth();
  const navigate = useNavigate();

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const totalDays = 30;
  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);

  const getTasksForDay = (day) => {
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    const dateStr = `2026-06-${dayStr}`;
    return tasks.filter(t => t.dueDate === dateStr);
  };

  const getPriorityColor = (p) => {
    switch (p) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-blue-500';
      default: return 'bg-emerald-500';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Calendar Header */}
      <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <CalendarIcon className="text-ocean" size={26} />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Deadlines Calendar</h1>
            <p className="text-xs text-slate-500">Track task due dates and project milestones dynamically.</p>
          </div>
        </div>

        {/* Month select controls (mock) */}
        <div className="flex items-center space-x-3 glass-pill px-3 py-1.5 border border-white/20">
          <ChevronLeft size={16} className="opacity-50 cursor-not-allowed text-slate-500" />
          <span className="text-xs font-bold font-mono">JUNE 2026</span>
          <ChevronRight size={16} className="opacity-50 cursor-not-allowed text-slate-500" />
        </div>
      </div>

      {/* Calendar Grid Container */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg space-y-4">
        
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">
          {weekDays.map(d => <div key={d}>{d}</div>)}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2">
          {daysArray.map((day) => {
            const dayTasks = getTasksForDay(day);
            return (
              <div 
                key={day}
                className="min-h-[85px] p-2 rounded-xl border border-white/15 dark:border-white/5 bg-white/15 dark:bg-black/10 flex flex-col justify-between hover:border-ocean/40 transition-colors duration-200"
              >
                <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400">{day}</span>
                
                <div className="space-y-1 mt-1.5 flex-1 overflow-y-auto max-h-[60px] no-scrollbar">
                  {dayTasks.map(task => (
                    <div
                      key={task.id}
                      onClick={() => navigate(`/tasks-table?id=${task.id}`)}
                      className="px-1.5 py-0.5 rounded text-[8px] font-bold text-white cursor-pointer truncate hover:opacity-80 transition-opacity flex items-center space-x-1"
                      style={{ background: 'rgba(14, 165, 233, 0.85)' }}
                      title={task.title}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(task.priority)} shrink-0`}></span>
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};

export default Calendar;
