'use client';

import { format } from 'date-fns';

const statusStyles = {
  pending: 'bg-rose-100 text-rose-800',
  'in-progress': 'bg-amber-100 text-amber-800',
  completed: 'bg-emerald-100 text-emerald-800',
};

const priorityStyles = {
  low: 'bg-slate-100 text-slate-700',
  medium: 'bg-amber-100 text-amber-800',
  high: 'bg-rose-100 text-rose-800',
};

export default function TaskCard({ task, onEdit, onDelete, onStatusCycle }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{task.description || 'No description provided.'}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onStatusCycle?.(task)}
            title="Click to advance status"
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[task.status] || statusStyles.pending
            } focus:outline-none focus:ring-2 focus:ring-brand-200`}
          >
            {task.status.replace('-', ' ')}
          </button>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              priorityStyles[task.priority] || priorityStyles.medium
            }`}
          >
            {task.priority}
          </span>
          <span className="text-xs text-slate-400">
            {task.createdAt ? format(new Date(task.createdAt), 'MMM d, yyyy') : ''}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task)}
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
