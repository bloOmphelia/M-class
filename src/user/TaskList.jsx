import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import TaskSubmitModal from '../components/TaskSubmitModal';

const TaskList = () => {
    const [tasks, setTasks] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState(null);

    const fetchTasks = async () => {
        const { data, error } = await supabase.from('task').select('*');
        if (error) {
            console.error(error);
            alert('Gagal mengambil data tugas');
        } else {
            setTasks(data);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleSubmitTask = async (id) => {
        const confirmSubmit = confirm('Yakin ingin mengumpulkan tugas ini?');
        if(!confirmSubmit) return;

        const {error} = await supabase
        .from('task')
        .update({ status: 'selesai'})
        .eq('id', id)
        
        if (error) {
            console.error(error);
            alert('Gagal mengumpulkan tugas');
        } else {
            alert('Tugas berhasil dikumpulkan');
            fetchTasks();
        }
    };


  return (
        <div className="max-w-2xl mx-auto mt-6 p-4">
            <h1 className="text-2xl font-bold mb-4">Daftar Tugas</h1>
            <ul className="space-y-2">
                {tasks.map((task) => (
                    <li key={task.id} className="bg-white p-4 rounded shadow">
                        <p className="font-semibold">{task.title}</p>
                        <p className="text-sm text-gray-600">{task.description}</p>
                        <p className="text-sm text-gray-500">Deadline: {task.deadline}</p>
                        <p
                            className={`text-sm ${
                                task.status === 'selesai' ? 'text-green-600' : 'text-red-600'
                            }`}
                        >
                            Status: {task.status}
                        </p>
                        {task.status !== 'selesai' && (
                            <button
                            onClick={() => {
                                setModalOpen(true);
                                setSelectedTaskId(task.id);
                            }}
                            className='mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition'
                            >
                                Kumpulkan
                            </button>
                        )}
                    </li>
                ))}
            </ul>
            <TaskSubmitModal 
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            taskId={selectedTaskId}
            refreshTasks={fetchTasks}
            />
        </div>
    );
};

export default TaskList;