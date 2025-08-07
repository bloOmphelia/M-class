import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import ModalInfo from '../components/ModalInfo';
import { BookOpen, Edit, Trash2, Eye } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ClassManagement = () => {
  const [classes, setClasses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentClass, setCurrentClass] = useState({
    name: '',
    description: '',
    schedule: ''
  });
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const fetchClasses = async () => {
    try {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .order('createdAt', { ascending: false });

      if (error) throw error;
      setClasses(data);
    } catch (err) {
      console.error(err);
      alert('Gagal mengambil data kelas.');
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleOpenModal = (kelas = null) => {
    if (kelas) {
      setIsEditing(true);
      setEditId(kelas.id);
      setCurrentClass({
        name: kelas.name,
        description: kelas.description,
        schedule: kelas.schedule
      });
    } else {
      setIsEditing(false);
      setEditId(null);
      setCurrentClass({
        name: '',
        description: '',
        schedule: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setCurrentClass({
      name: '',
      description: '',
      schedule: ''
    });
    setEditId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentClass({ ...currentClass, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, description, schedule } = currentClass;
    if (!name || !description || !schedule) {
      alert('Mohon lengkapi semua field');
      return;
    }

    try {
      if (isEditing) {
        const { error } = await supabase
          .from('classes')
          .update({ name, description, schedule })
          .eq('id', editId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('classes')
          .insert([{ name, description, schedule, createdAt: Math.floor(Date.now() / 1000) }]);
        if (error) throw error;
      }
      fetchClasses();
      handleCloseModal();
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan kelas');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus kelas?')) {
      try {
        const { error } = await supabase.from('classes').delete().eq('id', id);
        if (error) throw error;
        fetchClasses();
      } catch (err) {
        console.error(err);
        alert('Gagal menghapus kelas.');
      }
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-[#082846] mb-6" data-aos="fade-down">
        🎓 Manajemen Kelas
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">

        <button
          onClick={() => handleOpenModal()}
          className="relative bg-white border-2 border-dashed border-[#0098AF] rounded-xl hover:bg-[#DBEDF1] transition aspect-[4/3] flex flex-col items-center justify-center"
          data-aos="zoom-in"
        >
          <div className="text-4xl text-[#0098AF] font-bold mb-1">+</div>
          <div className="text-sm text-[#017F9B] font-semibold text-center">Tambah Kelas</div>
        </button>

        {classes.map((kelas, index) => (
          <div
            key={kelas.id}
            className="relative bg-white rounded-xl shadow hover:shadow-lg overflow-hidden group min-h-[200px] transition"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#B7E5EB] to-[#DBEDF1] rounded-xl group-hover:brightness-95 transition" />

            <div className="relative z-10 p-3 sm:p-4 flex flex-col h-full justify-between">
              <div className="flex items-center justify-center bg-[#0098AF]/10 text-[#0098AF] w-10 h-10 sm:w-12 sm:h-12 rounded-xl mb-3">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div className="flex-grow">
                <h2 className="text-base sm:text-lg font-semibold text-[#082846] mb-1 line-clamp-2">
                  {kelas.name}
                </h2>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {kelas.description}
                </p>
              </div>

              <div className="mt-3 space-y-1">
                <p className="text-xs text-gray-500">Jadwal: {kelas.schedule}</p>
                <div className="flex gap-1 mt-2">
                  <button
                    onClick={() => handleOpenModal(kelas)}
                    className="flex-1 bg-[#1EB2C3] text-white text-xs sm:text-sm py-1.5 rounded-lg hover:bg-[#17B1C3] transition flex items-center justify-center gap-1"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(kelas.id)}
                    className="flex-1 bg-[#E74D27] text-white text-xs sm:text-sm py-1.5 rounded-lg hover:bg-[#c03d1e] transition flex items-center justify-center gap-1"
                  >
                    <Trash2 size={14} /> Hapus
                  </button>
                  <button
                    onClick={() => navigate(`/tasks/${kelas.id}`)}
                    className="flex-1 bg-[#017F9B] text-white text-xs sm:text-sm py-1.5 rounded-lg hover:bg-[#0098AF] transition flex items-center justify-center gap-1"
                  >
                    <Eye size={14} /> Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ModalInfo
        isOpen={isModalOpen}
        isEditing={isEditing}
        currentClass={currentClass}
        onClose={handleCloseModal}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ClassManagement;
