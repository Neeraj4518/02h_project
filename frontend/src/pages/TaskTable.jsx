import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowUpDown, Search, Edit2, Trash2, PlusCircle 
} from 'lucide-react';

const TaskTable = () => {
  const { tasks, updateTask, deleteTask, team, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [sortField, setSortField] = useState('dueDate');
  const [sortAsc, setSortAsc] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal states for edit
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editPriority, setEditPriority] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const [editAssignee, setEditAssignee] = useState('');

  const path = location.pathname;

  let pageTitle = 'All Project Tasks';
  let pageDesc = 'Comprehensive roster of all logged system actions.';
  
  if (path === '/tasks-completed') {
    pageTitle = 'Completed Tasks';
    pageDesc = 'Roster showing finished sprint deliveries.';
  } else if (path === '/tasks-pending') {
    pageTitle = 'Pending Tasks';
    pageDesc = 'Items in backlog awaiting developer pickup.';
  } else if (path === '/tasks-progress') {
    pageTitle = 'Tasks in Progress';
    pageDesc = 'Active workspace priorities currently being coded.';
  } else if (path === '/my-tasks') {
    pageTitle = 'My Assigned Tasks';
    pageDesc = 'Action items allocated directly to your user.';
  }

  const preFilteredTasks = tasks.filter(t => {
    if (path === '/tasks-completed') return t.status === 'completed';
    if (path === '/tasks-pending') return t.status === 'pending';
    if (path === '/tasks-progress') return t.status === 'in-progress';
    if (path === '/my-tasks') return t.assigneeId === user?.id;
    return true;
  });

  const searchedTasks = preFilteredTasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    (t.category && t.category.toLowerCase().includes(search.toLowerCase()))
  );

  const sortedTasks = [...searchedTasks].sort((a, b) => {
    let valA = a[sortField] || '';
    let valB = b[sortField] || '';

    if (sortField === 'priority') {
      const order = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
      valA = order[valA] || 0;
      valB = order[valB] || 0;
    }

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
      } catch (err) {
        alert('Failed to delete task.');
      }
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDesc(task.description || '');
    setEditStatus(task.status);
    setEditPriority(task.priority);
    setEditCategory(task.category || 'General');
    setEditDueDate(task.dueDate);
    setEditAssignee(task.assigneeId || '');
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateTask(editingTask.id, {
        title: editTitle,
        description: editDesc,
        status: editStatus,
        priority: editPriority,
        category: editCategory,
        dueDate: editDueDate,
        assigneeId: editAssignee
      });
      setEditingTask(null);
    } catch (err) {
      alert('Failed to update task.');
    }
  };

  const getAssigneeName = (id) => {
    const member = team.find(m => m.id === id || m.userId === id);
    return member?.name || 'Unassigned';
  };

  const getPriorityBadge = (p) => {
    switch (p) {
      case 'Critical': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'High': return 'bg-orange-500/10 text-orange-500 border border-orange-500/20';
      case 'Medium': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      default: return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
    }
  };

  const getStatusBadge = (s) => {
    switch (s) {
      case 'completed': return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      case 'in-progress': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      default: return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Table Header */}
      <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{pageTitle}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{pageDesc}</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={14} />
            </span>
            <input
              type="text"
              className="pl-8 pr-4 py-1.5 rounded-full border border-white/20 dark:border-white/10 bg-white/25 dark:bg-black/15 text-xs focus:outline-none focus:ring-1 focus:ring-ocean w-48 text-slate-900 dark:text-slate-100"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => navigate('/add-task')}
            className="px-4 py-1.5 rounded-full bg-ocean hover:bg-ocean/90 text-white text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <PlusCircle size={14} />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="glass-panel rounded-2xl border border-white/20 dark:border-white/10 shadow-lg overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/15 dark:border-white/5 bg-white/10 dark:bg-black/10 text-slate-500 dark:text-slate-400 uppercase font-semibold">
              <th className="py-4 px-5 cursor-pointer hover:text-ocean select-none" onClick={() => toggleSort('title')}>
                <div className="flex items-center space-x-1">
                  <span>Task Title</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-ocean select-none" onClick={() => toggleSort('category')}>
                <div className="flex items-center space-x-1">
                  <span>Category</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-ocean select-none" onClick={() => toggleSort('priority')}>
                <div className="flex items-center space-x-1">
                  <span>Priority</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-ocean select-none" onClick={() => toggleSort('status')}>
                <div className="flex items-center space-x-1">
                  <span>Status</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-ocean select-none" onClick={() => toggleSort('dueDate')}>
                <div className="flex items-center space-x-1">
                  <span>Due Date</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-4 px-4">Assignee</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 dark:divide-white/5">
            {sortedTasks.map(task => (
              <tr key={task.id} className="hover:bg-white/5 dark:hover:bg-black/5 transition-colors">
                <td className="py-3.5 px-5 font-bold">{task.title}</td>
                <td className="py-3.5 px-4 capitalize">{task.category || 'General'}</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${getPriorityBadge(task.priority)}`}>
                    {task.priority}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize ${getStatusBadge(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-medium text-slate-500 dark:text-slate-400">{task.dueDate}</td>
                <td className="py-3.5 px-4 font-semibold">{getAssigneeName(task.assigneeId)}</td>
                <td className="py-3.5 px-5 text-right space-x-2">
                  <button 
                    onClick={() => handleEditClick(task)}
                    className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 transition-colors cursor-pointer"
                    title="Edit Task"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button 
                    onClick={() => handleDelete(task.id)}
                    className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors cursor-pointer"
                    title="Delete Task"
                  >
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {sortedTasks.length === 0 && (
              <tr>
                <td colSpan="7" className="py-8 text-center text-slate-400 font-semibold">
                  No matching tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal (Glassmorphism overlay) */}
      {editingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-lg p-6 rounded-2xl border border-white/20 shadow-2xl relative">
            <h3 className="text-lg font-bold mb-4">Edit Workspace Task</h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Description</label>
                <textarea
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs h-20 resize-none text-slate-900 dark:text-slate-100"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Status</label>
                  <select
                    className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs capitalize text-slate-900 dark:text-slate-100"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                  >
                    <option value="pending" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Pending</option>
                    <option value="in-progress" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">In Progress</option>
                    <option value="completed" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Priority</label>
                  <select
                    className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                  >
                    <option value="Low" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Low</option>
                    <option value="Medium" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Medium</option>
                    <option value="High" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">High</option>
                    <option value="Critical" className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">Critical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Due Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Assignee</label>
                <select
                  className="w-full px-3 py-2 rounded-lg border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 focus:outline-none text-xs text-slate-900 dark:text-slate-100"
                  value={editAssignee}
                  onChange={(e) => setEditAssignee(e.target.value)}
                >
                  {team.map(m => (
                    <option key={m.id || m.userId} value={m.id || m.userId} className="bg-[#f0f9ff] dark:bg-[#0a0f1c]">
                      {m.name} ({m.role})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                  className="px-4 py-2 rounded-xl border border-white/20 text-xs font-bold hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-ocean hover:bg-ocean/90 text-white text-xs font-bold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default TaskTable;
