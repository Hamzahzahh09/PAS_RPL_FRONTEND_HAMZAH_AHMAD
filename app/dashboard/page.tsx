'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../lib/axios';
import { Task } from '../../types';
import Navbar from '../../components/Navbar';
import TaskCard from '../../components/TaskCard';
import TaskForm from '../../components/TaskForm';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data.data || response.data);
    } catch (error) {
      toast.error('Gagal mengambil data tugas');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const storedUsername = localStorage.getItem('username');
    if (storedUsername) setUsername(storedUsername);

    fetchTasks();
  }, [router, fetchTasks]);

  const handleCreateTask = async (title: string, description: string) => {
    setIsSubmitting(true);
    try {
      await api.post('/tasks', { title, description });
      toast.success('Tugas berhasil ditambahkan');
      fetchTasks();
    } catch (error) {
      toast.error('Gagal menambahkan tugas');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus tugas ini?')) return;
    
    setDeletingId(id);
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Tugas berhasil dihapus');
      fetchTasks();
    } catch (error) {
      toast.error('Gagal menghapus tugas');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={username} />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TaskForm onSubmit={handleCreateTask} isLoading={isSubmitting} />

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Daftar Tugas Anda</h2>
          
          {tasks.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500 font-medium">Belum ada tugas. Silakan tambah tugas baru di atas!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDeleteTask}
                  isDeleting={deletingId === task.id}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
