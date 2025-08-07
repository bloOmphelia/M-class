import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import TaskSubmitModal from '../components/TaskSubmitModal';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ClassDetail = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [userId, setUserId] = useState('');
  const [submissions, setSubmissions] = useState({});

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchUserAndTasks();
  }, []);

  const fetchUserAndTasks = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    setUserId(user.id);

    const { data: taskData } = await supabase
      .from('task')
      .select('*')
      .eq('classid', id);

    setTasks(taskData || []);

    const { data: submissionData } = await supabase
      .from('submissions')
      .select('*')
      .eq('user_id', user.id);

    const submissionMap = {};
    (submissionData || []).forEach((item) => {
      submissionMap[item.task_id] = item;
    });

    setSubmissions(submissionMap);
  };

  const handleOpenModal = (taskId) => {
    setSelectedTaskId(taskId);
    setModalOpen(true);
  };

  const handleRefresh = () => {
    fetchUserAndTasks();
    setModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <h1
        className="text-xl sm:text-2xl font-bold text-gray-800 mb-6"
        data-aos="fade-down"
      >
        📋 Daftar Tugas Kelas
      </h1>

      {tasks.length === 0 ? (
        <p className="text-gray-500">Belum ada tugas</p>
      ) : (
        <>
          <div
            className="hidden sm:block overflow-x-auto shadow rounded-lg"
            data-aos="fade-up"
          >
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3 text-left">No</th>
                  <th className="px-6 py-3 text-left">Judul</th>
                  <th className="px-6 py-3 text-left">Deskripsi</th>
                  <th className="px-6 py-3 text-left">Deadline</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {tasks.map((task, index) => {
                  const submission = submissions[task.id];
                  const isSelesai = !!submission;
                  const statusClass = isSelesai
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700';

                  return (
                    <tr
                      key={task.id}
                      className="hover:bg-gray-50 transition"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <td className="px-6 py-4 font-medium">{index + 1}</td>
                      <td className="px-6 py-4 font-medium">{task.title}</td>
                      <td className="px-6 py-4">{task.description}</td>
                      <td className="px-6 py-4">{task.deadline}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClass}`}
                        >
                          {isSelesai ? 'Selesai' : 'Belum Selesai'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {!isSelesai && (
                          <button
                            onClick={() => handleOpenModal(task.id)}
                            className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                          >
                            Kumpulkan
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="space-y-4 sm:hidden">
            {tasks.map((task, index) => {
              const submission = submissions[task.id];
              const isSelesai = !!submission;
              const statusClass = isSelesai
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700';

              return (
                <div
                  key={task.id}
                  className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h2 className="text-base font-semibold text-gray-800">
                    {task.title}
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                  <p className="text-sm mb-1">
                    <span className="font-semibold text-gray-700">Deadline: </span>
                    {task.deadline}
                  </p>
                  <p className="text-sm mb-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClass}`}
                    >
                      {isSelesai ? 'Selesai' : 'Belum Selesai'}
                    </span>
                  </p>
                  {!isSelesai && (
                    <button
                      onClick={() => handleOpenModal(task.id)}
                      className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                    >
                      Kumpulkan
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <TaskSubmitModal
            onClose={() => setModalOpen(false)}
            taskId={selectedTaskId}
            refreshTasks={handleRefresh}
          />
        </div>
      )}
    </div>
  );
};

export default ClassDetail;
