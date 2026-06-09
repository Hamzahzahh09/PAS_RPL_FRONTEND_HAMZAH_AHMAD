'use client';

import { Task } from '../types';
import { Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export default function TaskCard({ task, onDelete, isDeleting }: TaskCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <h3 className="text-lg font-semibold text-gray-900 break-words">{task.title}</h3>
          <p className="mt-2 text-gray-600 text-sm whitespace-pre-wrap break-words">{task.description}</p>
          <span className="mt-4 inline-block text-xs text-gray-400">
            {new Date(task.createdAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
        <button
          onClick={() => onDelete(task.id)}
          disabled={isDeleting}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
          title="Hapus Task"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}
