import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import TaskModal from '../components/TaskModal';
import { Pencil, Trash2, Plus } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Task = () => {
  const { classId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTask, setCurrentTask] = useState({
    title: '',
    description: '',
    deadline: '',
    classid: classId || ''
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [classId]);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('task')
        .select('*')
        .eq('classid', classId)
        .order('deadline', { ascending: true });

      if (error) throw error;
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err.message);
      alert('Gagal mengambil data tugas');
    }
  };

  const handleOpenModal = (task = null) => {
    if (task) {
      setCurrentTask(task);
      setIsEditing(true);
    } else {
      setCurrentTask({
        title: '',
        description: '',
        deadline: '',
        classid: classId
      });
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentTask({
      title: '',
      description: '',
      deadline: '',
      classid: classId
    });
  };

  const handleSubmit = async () => {
    try {
      if (isEditing) {
        const { error } = await supabase
          .from('task')
          .update({
            title: currentTask.title,
            description: currentTask.description,
            deadline: currentTask.deadline
          })
          .eq('id', currentTask.id);

        if (error) throw error;
      } else {
        const { id, ...taskData } = currentTask;
        const { error } = await supabase
          .from('task')
          .insert([taskData]);

        if (error) throw error;
      }

      fetchTasks();
      handleCloseModal();
    } catch (err) {
      console.error('Error saving task:', err.message);
      alert('Gagal menyimpan tugas');
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Yakin ingin menghapus tugas ini?');
    if (!confirm) return;

    try {
      const { error } = await supabase.from('task').delete().eq('id', id);
      if (error) throw error;
      fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err.message);
      alert('Gagal menghapus tugas');
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3"
        data-aos="fade-down"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-[#082846]">📋 Daftar Tugas</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-[#0098AF] text-white px-4 py-2 rounded-lg hover:bg-[#017F9B] transition"
        >
          <Plus className="w-5 h-5" />
          Tambah Tugas
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-[#59A6B3]" data-aos="fade-in">Belum ada tugas</p>
      ) : (
        <>

          <div
            className="hidden sm:block overflow-x-auto shadow rounded-lg"
            data-aos="zoom-in-up"
          >
            <table className="min-w-full divide-y divide-[#DBEDF1] text-sm bg-white">
              <thead className="bg-[#B7E5EB] text-[#082846] uppercase text-xs">
                <tr>
                  <th className="px-6 py-3 text-left">No</th>
                  <th className="px-6 py-3 text-left">Judul</th>
                  <th className="px-6 py-3 text-left">Deskripsi</th>
                  <th className="px-6 py-3 text-left">Deadline</th>
                  <th className="px-6 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DBEDF1] text-[#082846]">
                {tasks.map((task, index) => (
                  <tr key={task.id} className="hover:bg-[#F3FAFC] transition" data-aos="fade-up" data-aos-delay={index * 100}>
                    <td className="px-6 py-4 font-medium">{index + 1}</td>
                    <td className="px-6 py-4 font-medium">{task.title}</td>
                    <td className="px-6 py-4">{task.description}</td>
                    <td className="px-6 py-4">{task.deadline}</td>
                    <td className="px-6 py-4 text-center flex justify-center gap-2">
                      <button
                        onClick={() => handleOpenModal(task)}
                        className="flex items-center gap-1 text-[#F7971E] hover:text-[#c27916]"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="flex items-center gap-1 text-[#E74D27] hover:text-[#b63c1d]"
                      >
                        <Trash2 size={16} />
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sm:hidden space-y-4">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="bg-white border border-[#DBEDF1] rounded-lg p-4 shadow flex flex-col gap-2"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h2 className="text-lg font-semibold text-[#082846]">{task.title}</h2>
                <p className="text-sm text-[#017F9B]">{task.description}</p>
                <p className="text-sm text-[#1EB2C3]">
                  <span className="font-medium">Deadline: </span>
                  {task.deadline}
                </p>
                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => handleOpenModal(task)}
                    className="flex items-center gap-1 text-sm text-[#F7971E] hover:text-[#c27916]"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="flex items-center gap-1 text-sm text-[#E74D27] hover:text-[#b63c1d]"
                  >
                    <Trash2 size={16} />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {isModalOpen && (
        <TaskModal
          task={currentTask}
          setTask={setCurrentTask}
          onClose={handleCloseModal}
          onSubmit={handleSubmit}
          isEditing={isEditing}
        />
      )}
    </div>
  );
};

export default Task;
