import React, { useState } from 'react';
import { Task, Status } from '../../types';
import { CheckCircle2, Circle, Clock, Plus, Calendar, GripVertical } from 'lucide-react';

interface TaskManagerProps {
  initialTasks?: Task[];
}

const DUMMY_TASKS: Task[] = [
  { id: '1', title: 'Complete React assignment', status: 'todo', priority: 'high', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', title: 'Review mock interview notes', status: 'in-progress', priority: 'medium', dueDate: '2026-08-01', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', title: 'Apply to 5 companies', status: 'done', priority: 'high', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

export const TaskManager: React.FC<TaskManagerProps> = ({ initialTasks = DUMMY_TASKS }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const toggleTaskStatus = (taskId: string) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, status: t.status === 'done' ? 'todo' : 'done' };
      }
      return t;
    }));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substring(7),
      title: newTaskTitle.trim(),
      status: 'todo',
      priority: 'medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.status === 'done' && b.status !== 'done') return 1;
    if (a.status !== 'done' && b.status === 'done') return -1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="flex flex-col h-full bg-gray-50/50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-indigo-500" />
            Tasks
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your daily priorities</p>
        </div>
      </div>

      <form onSubmit={addTask} className="mb-6 relative">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Add a new task..."
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all shadow-sm text-gray-800 dark:text-gray-200"
        />
        <Plus className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
      </form>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {sortedTasks.map(task => (
          <div
            key={task.id}
            className={`group flex items-center gap-3 p-4 bg-white dark:bg-gray-950 border ${task.status === 'done' ? 'border-transparent opacity-60' : 'border-gray-200 dark:border-gray-800'} rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer`}
            onClick={() => toggleTaskStatus(task.id)}
          >
            <button className="text-gray-400 hover:text-indigo-500 transition-colors focus:outline-none">
              <GripVertical className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
            </button>
            
            <button className={`focus:outline-none transition-colors ${task.status === 'done' ? 'text-green-500' : 'text-gray-300 dark:text-gray-600 hover:text-indigo-400'}`}>
              {task.status === 'done' ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            </button>
            
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${task.status === 'done' ? 'text-gray-500 line-through' : 'text-gray-800 dark:text-gray-200'}`}>
                {task.title}
              </p>
            </div>
            
            {task.dueDate && (
              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md">
                <Calendar className="w-3.5 h-3.5" />
                <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              </div>
            )}
          </div>
        ))}
        {sortedTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-40 text-gray-500 dark:text-gray-400">
            <CheckCircle2 className="w-10 h-10 mb-3 opacity-20" />
            <p className="text-sm">No tasks yet. Add one above!</p>
          </div>
        )}
      </div>
    </div>
  );
};
