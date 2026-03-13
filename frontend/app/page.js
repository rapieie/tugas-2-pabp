'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest, logout } from '../lib/api';
import { getAccessToken } from '../lib/auth';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const isAuthenticated = useMemo(() => Boolean(getAccessToken()), []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    fetchTasks();
  }, [isAuthenticated, router]);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await apiRequest('/api/tasks');
      setTasks(res.tasks || []);
    } catch (err) {
      if (err.status === 401) {
        await logout();
        router.push('/login');
        return;
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEdit = (task) => {
    setEditing(task);
    setShowForm(true);
  };

  const handleDelete = async (task) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await apiRequest(`/api/tasks/${task._id}`, { method: 'DELETE' });
      setTasks((prev) => prev.filter((item) => item._id !== task._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const statusCycle = {
    pending: 'in-progress',
    'in-progress': 'completed',
    completed: 'pending',
  };

  const handleStatusCycle = async (task) => {
    const nextStatus = statusCycle[task.status] || 'pending';
    try {
      const res = await apiRequest(`/api/tasks/${task._id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: nextStatus }),
      });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.task : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editing) {
        const res = await apiRequest(`/api/tasks/${editing._id}`, {
          method: 'PUT',
          body: JSON.stringify(data),
        });
        setTasks((prev) => prev.map((t) => (t._id === editing._id ? res.task : t)));
      } else {
        const res = await apiRequest('/api/tasks', {
          method: 'POST',
          body: JSON.stringify(data),
        });
        setTasks((prev) => [res.task, ...prev]);
      }

      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Your Tasks</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your tasks with a modern dashboard UI. Create, update, and delete tasks quickly.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          + New Task
        </button>
      </div>

      {showForm ? (
        <TaskForm
          task={editing}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      ) : null}

      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <p className="text-sm text-slate-500">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">You have no tasks yet. Add one to get started.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusCycle={handleStatusCycle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
