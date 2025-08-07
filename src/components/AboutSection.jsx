import React from 'react';
import { FaChalkboardTeacher, FaTasks, FaChartLine } from 'react-icons/fa';

const AboutSection = () => {
  return (
    <section className="w-full py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-[#082846] mb-3">
          Why Choose Our Platform?
        </h2>
        <p className="text-[#082846]/70 mb-6 max-w-xl mx-auto text-sm md:text-base">
          Kami menyediakan alat yang memudahkan guru dan siswa dalam mengelola kelas, tugas, dan aktivitas belajar sehari-hari.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#88D6E0] rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <div className="text-[#E74D27] text-3xl mb-2"><FaChalkboardTeacher /></div>
            <h3 className="text-lg font-semibold text-[#082846] mb-1">Pengelolaan Kelas Mudah</h3>
            <p className="text-[#082846]/70 text-sm">Atur dan pantau kelas dalam satu dashboard terpusat.</p>
          </div>

          <div className="bg-[#88D6E0] rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <div className="text-[#E74D27] text-3xl mb-2"><FaTasks /></div>
            <h3 className="text-lg font-semibold text-[#082846] mb-1">Manajemen Tugas</h3>
            <p className="text-[#082846]/70 text-sm">Buat dan awasi tugas dengan sistem yang terstruktur dan mudah digunakan.</p>
          </div>

          <div className="bg-[#88D6E0] rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <div className="text-[#E74D27] text-3xl mb-2"><FaChartLine /></div>
            <h3 className="text-lg font-semibold text-[#082846] mb-1">Laporan Kinerja</h3>
            <p className="text-[#082846]/70 text-sm">Pantau perkembangan dan statistik kelas secara real-time.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
