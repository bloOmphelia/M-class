import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import { BookOpen } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ClassList = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const fetchClasses = async () => {
      const { data, error } = await supabase.from('classes').select('*');
      if (error) console.error('Error fetching classes:', error);
      else setClasses(data);
    };

    fetchClasses();
  }, []);

  return (
    <div className="p-4 sm:p-6">
      <h1
        className="text-2xl sm:text-3xl font-bold mb-6 text-[#082846]"
        data-aos="fade-down"
      >
        📚 Daftar Kelas
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {classes.map((kelas, index) => (
          <div
            key={kelas.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="relative bg-white rounded-xl shadow hover:shadow-lg overflow-hidden group min-h-[200px] transition"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] rounded-xl group-hover:brightness-95 transition" />

            <div className="relative z-10 p-3 sm:p-4 flex flex-col h-full justify-between pb-5">
              <div className="flex items-center justify-center bg-white/30 text-white w-10 h-10 sm:w-12 sm:h-12 rounded-xl mb-3 shadow-md">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div className="flex-grow">
                <h2 className="text-base sm:text-lg font-semibold text-white mb-1 line-clamp-2">
                  {kelas.name}
                </h2>
                <p className="text-sm text-white/80 line-clamp-2">
                  {kelas.description}
                </p>
              </div>

              <div className="mt-3">
                <p className="text-xs text-white/60 mb-2">
                  Jadwal: {kelas.schedule}
                </p>
                <Link
                  to={`/classes/${kelas.id}`}
                  className="inline-block w-full text-center bg-white text-[#0098AF] py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassList;
