import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, ArrowLeft, CheckCircle } from 'lucide-react';

const AddTask = () => {
  const { createTask, team } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Frontend');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [assigneeId, setAssigneeId] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createTask({
        title,
        description,
        status,
        priority,
        category,
        dueDate,
        assigneeId: assigneeId || undefined
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/tasks');
      }, 1500);
    } catch (err) {
      alert('Failed to create task. Check network or connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-full glass-pill hover:text-ocean transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create Workspace Task</h1>
          <p className="text-xs text-slate-500">Insert details to allocate task state and priority parameters.</p>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm flex items-center space-x-2 animate-pulse">
          <CheckCircle size={20} />
          <span>Task created successfully! Redirecting to board...</span>
        </div>
      )}

      {/* Complex Form Card */}
      <div className="glass-panel p-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Task Title
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
              placeholder="e.g. Implement Layout Grid"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Task Description
            </label>
            <textarea
              className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs h-28 resize-none text-slate-900 dark:text-slate-100"
              placeholder="Provide context and requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Task Status
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pending" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Pending</option>
                <option value="in-progress" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">In Progress</option>
                <option value="completed" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Priority Level
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Low</option>
                <option value="Medium" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Medium</option>
                <option value="High" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">High</option>
                <option value="Critical" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Category
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
                placeholder="Frontend, Backend..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Due Date
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Assignee
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-ocean/50 focus:border-ocean text-xs text-slate-900 dark:text-slate-100"
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
              >
                <option value="" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Assign to Me</option>
                {team.map(m => (
                  <option key={m.id || m.userId} value={m.id || m.userId} className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">
                    {m.name} ({m.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-ocean to-sunset text-white text-sm font-bold shadow-lg shadow-ocean/20 hover:opacity-90 active:scale-98 transition-all flex justify-center items-center space-x-2 cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <PlusCircle size={18} />
                <span>Create Task</span>
              </>
            )}
          </button>
        </form>
      </div>

    </div>
  );
};

export default AddTask;
