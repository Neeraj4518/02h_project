import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Search, Filter, AlertTriangle, ArrowRightLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Kanban = () => {
  const { tasks, updateTask, team } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const columns = [
    { id: 'pending', title: 'Pending / To Do', color: 'border-t-amber-500 bg-amber-500/5' },
    { id: 'in-progress', title: 'In Progress', color: 'border-t-ocean bg-ocean/5' },
    { id: 'completed', title: 'Completed', color: 'border-t-emerald-500 bg-emerald-500/5' }
  ];

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;
    
    const currentTask = tasks.find(t => t.id === taskId);
    if (currentTask && currentTask.status !== targetStatus) {
      try {
        await updateTask(taskId, { status: targetStatus });
      } catch (err) {
        alert('Failed to update task status.');
      }
    }
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          t.description.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
    return matchesSearch && matchesPriority && matchesCategory;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'High': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Medium': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  const getAssigneeAvatar = (assigneeId) => {
    const member = team.find(m => m.id === assigneeId || m.userId === assigneeId);
    return member?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${assigneeId}`;
  };

  const getAssigneeName = (assigneeId) => {
    const member = team.find(m => m.id === assigneeId || m.userId === assigneeId);
    return member?.name || 'Unassigned';
  };

  const categories = ['All', ...new Set(tasks.map(t => t.category || 'General'))];

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <span>Interactive Agile Board</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-ocean/20 text-ocean font-semibold">Drag & Drop Enabled</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Drag cards between status headers to update task state live.
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={14} />
            </span>
            <input
              type="text"
              className="pl-8 pr-4 py-1.5 rounded-full border border-white/20 dark:border-white/10 bg-white/25 dark:bg-black/15 text-xs focus:outline-none focus:ring-1 focus:ring-ocean w-44"
              placeholder="Search boards..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10 bg-white/25 dark:bg-black/15 text-xs focus:outline-none capitalize"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            className="px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10 bg-white/25 dark:bg-black/15 text-xs focus:outline-none capitalize"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
            ))}
          </select>

          <button
            onClick={() => navigate('/add-task')}
            className="px-4 py-1.5 rounded-full bg-ocean hover:bg-ocean/90 text-white text-xs font-bold transition-all cursor-pointer"
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Board Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => {
          const colTasks = filteredTasks.filter(t => t.status === col.id);
          return (
            <div 
              key={col.id} 
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`rounded-2xl border-t-4 border-x border-b border-white/20 dark:border-white/10 shadow-sm p-4 min-h-[450px] flex flex-col ${col.color}`}
            >
              <div className="flex items-center justify-between mb-4 border-b border-white/15 dark:border-white/5 pb-2">
                <h3 className="font-bold text-sm tracking-wide">{col.title}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/30 dark:bg-black/30">
                  {colTasks.length}
                </span>
              </div>
              
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1">
                {colTasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    className="glass-panel p-4 rounded-xl border border-white/30 dark:border-white/5 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing hover-scale group relative"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">
                        {task.category || 'General'}
                      </span>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold group-hover:text-ocean transition-colors duration-200 line-clamp-1">
                      {task.title}
                    </h4>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {task.description || 'No description provided.'}
                    </p>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/15 dark:border-white/5">
                      <div className="flex items-center space-x-1">
                        <span className="text-[10px] text-slate-400">Due:</span>
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{task.dueDate}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1.5" title={getAssigneeName(task.assigneeId)}>
                        <img 
                          src={getAssigneeAvatar(task.assigneeId)} 
                          alt="avatar" 
                          className="w-5 h-5 rounded-full bg-white/20 border border-ocean/30"
                        />
                        <span className="text-[10px] font-semibold truncate max-w-[80px]">
                          {getAssigneeName(task.assigneeId).split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {colTasks.length === 0 && (
                  <div className="h-full flex flex-col justify-center items-center text-center p-6 text-slate-400 dark:text-slate-500 mt-12">
                    <ArrowRightLeft size={24} className="opacity-40 animate-pulse mb-2" />
                    <p className="text-xs font-semibold">Column Empty</p>
                    <p className="text-[10px] mt-1">Drag items here to transition state.</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Kanban;
