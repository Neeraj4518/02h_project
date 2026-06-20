import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Download, FileText, Printer, ShieldAlert } from 'lucide-react';

const Reports = () => {
  const { tasks, user } = useAuth();

  const totalTasks = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  
  const critical = tasks.filter(t => t.priority === 'Critical').length;
  const high = tasks.filter(t => t.priority === 'High').length;

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ocean_tasks_report_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Title', 'Description', 'Status', 'Priority', 'Category', 'Due Date', 'Assignee ID', 'Created At'];
    const rows = tasks.map(t => [
      t.id,
      `"${t.title.replace(/"/g, '""')}"`,
      `"${(t.description || '').replace(/"/g, '""')}"`,
      t.status,
      t.priority,
      t.category || 'General',
      t.dueDate,
      t.assigneeId,
      t.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", encodeURI(csvContent));
    downloadAnchor.setAttribute("download", `ocean_tasks_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          header, footer, button, .no-print {
            display: none !important;
          }
          .print-container {
            border: none !important;
            box-shadow: none !important;
            background: transparent !important;
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Screen Control Panel */}
      <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center space-x-2">
            <FileText size={24} className="text-ocean" />
            <span>Reports & Compliance Exports</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Generate printable PDF execution audits, and export active sprint logs to JSON or CSV arrays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer text-slate-700 dark:text-slate-300"
          >
            <Download size={14} />
            <span>Export JSON</span>
          </button>
          
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer text-slate-700 dark:text-slate-300"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-ocean to-sunset text-white text-xs font-bold shadow-md hover:opacity-90 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Printer size={14} />
            <span>Print PDF Summary</span>
          </button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div className="glass-panel p-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg print-container max-w-4xl mx-auto space-y-6">
        
        {/* Document Header */}
        <div className="flex justify-between border-b-2 border-slate-950 dark:border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">FLOATING OCEAN SAAS PLATFORM</h2>
            <p className="text-xs text-slate-500 font-mono">WORKSPACE AUDIT REPORT SUMMARY</p>
          </div>
          <div className="text-right text-[10px] font-mono text-slate-500">
            <p>Generated At: {new Date().toISOString().replace('T', ' ').substring(0, 19)}</p>
            <p>Auditor Ref: {user?.name.toUpperCase()}</p>
          </div>
        </div>

        {/* Executive summary statement */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider">1. Executive Workload Summary</h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            This document compiles verified task entries and compliance summaries from the Floating Ocean persistent database. 
            A total of <strong className="font-bold">{totalTasks} tasks</strong> were scanned, yielding a status resolution rate 
            of <strong className="font-bold">{totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 100}%</strong>.
          </p>
        </div>

        {/* Audit metrics columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-3 border border-slate-300 rounded-lg text-center bg-slate-50 dark:bg-black/10">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Total Items</p>
            <p className="text-xl font-bold">{totalTasks}</p>
          </div>
          <div className="p-3 border border-slate-300 rounded-lg text-center bg-slate-50 dark:bg-black/10">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Completed</p>
            <p className="text-xl font-bold text-emerald-600">{completed}</p>
          </div>
          <div className="p-3 border border-slate-300 rounded-lg text-center bg-slate-50 dark:bg-black/10">
            <p className="text-[10px] font-bold text-slate-500 uppercase">In Progress</p>
            <p className="text-xl font-bold text-blue-600">{inProgress}</p>
          </div>
          <div className="p-3 border border-slate-300 rounded-lg text-center bg-slate-50 dark:bg-black/10">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Pending</p>
            <p className="text-xl font-bold text-amber-600">{pending}</p>
          </div>
        </div>

        {/* Priorities Section */}
        <div className="space-y-2 pt-2">
          <h3 className="text-sm font-bold uppercase tracking-wider flex items-center space-x-1.5">
            <ShieldAlert size={14} className="text-red-500" />
            <span>2. Security & Priority Assessment</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            The workspace identifies <strong className="text-red-500">{critical} Critical</strong> priority entries 
            and <strong className="text-orange-500">{high} High</strong> priority entries requiring resource reallocation.
          </p>
        </div>

        {/* Task List Table for print */}
        <div className="space-y-2 pt-2">
          <h3 className="text-sm font-bold uppercase tracking-wider">3. Work Item Ledger</h3>
          <div className="border border-slate-300 rounded-lg overflow-hidden">
            <table className="w-full text-left text-[10px] border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-black/20 font-bold border-b border-slate-300">
                  <th className="py-2 px-3">Title</th>
                  <th className="py-2 px-3">Category</th>
                  <th className="py-2 px-3">Priority</th>
                  <th className="py-2 px-3">Status</th>
                  <th className="py-2 px-3">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                {tasks.map(t => (
                  <tr key={t.id}>
                    <td className="py-2 px-3 font-semibold">{t.title}</td>
                    <td className="py-2 px-3 capitalize">{t.category || 'General'}</td>
                    <td className="py-2 px-3">{t.priority}</td>
                    <td className="py-2 px-3 capitalize">{t.status}</td>
                    <td className="py-2 px-3">{t.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Signature Area */}
        <div className="grid grid-cols-2 gap-8 pt-12 text-xs">
          <div>
            <p className="border-b border-slate-400 h-10 w-48"></p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">Authorized signature</p>
          </div>
          <div className="text-right flex flex-col items-end">
            <p className="border-b border-slate-400 h-10 w-48"></p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">Workspace reviewer stamp</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Reports;
