import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import {
  BookOpen,
  ClipboardList,
  User,
  BarChart3,
  Clock,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AdminDashboard = () => {
  const [totalKelas, setTotalKelas] = useState(0);
  const [totalTugas, setTotalTugas] = useState(0);
  const [totalPengguna, setTotalPengguna] = useState(0);
  const [profile, setProfile] = useState(null);
  const [penggunaBaru, setPenggunaBaru] = useState([]);
  const [progressData, setProgressData] = useState([]);

  const palette = {
    primary: '#0098AF',
    dark: '#082846',
    accent: '#E74D27',
    light: '#DBEDF1',
    card1: '#017F9B',
    card2: '#88D6E0',
    card3: '#59A6B3',
    chartBar: '#1EB2C3',
  };

  const gradientCircle = `absolute -top-6 -right-6 w-28 h-28 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] opacity-30 rounded-full blur-2xl z-0`;

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('email', user.email)
          .single();
        if (!error) setProfile(data);
      }
    };
    fetchProfile();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const { count: kelasCount } = await supabase
        .from('classes')
        .select('*', { count: 'exact', head: true });
      setTotalKelas(kelasCount || 0);

      const { count: tugasCount } = await supabase
        .from('task')
        .select('*', { count: 'exact', head: true });
      setTotalTugas(tugasCount || 0);

      const { count: penggunaCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });
      setTotalPengguna(penggunaCount || 0);
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchPenggunaBaru = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('email, created_at')
        .order('created_at', { ascending: false })
        .limit(5);

      if (!error) setPenggunaBaru(data || []);
    };
    fetchPenggunaBaru();
  }, []);

  useEffect(() => {
    const fetchProgressPerClass = async () => {
      const { data: classList } = await supabase.from('classes').select('*');
      const progressPromises = classList.map(async (kelas) => {
        const { data: tugasList } = await supabase
          .from('task')
          .select('id')
          .eq('classid', kelas.id);

        return {
          name: kelas.name,
          total: tugasList?.length || 0,
        };
      });

      const resolved = await Promise.all(progressPromises);
      setProgressData(resolved);
    };

    fetchProgressPerClass();
  }, []);

  const cardStyle =
    'bg-white p-6 rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300';

  const iconStyle = (bg, color, Icon) => (
    <div className={`p-3 rounded-full ${bg} ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
  );

  return (
    <div className="px-4 sm:px-6 py-6 bg-[#DBEDF1] min-h-screen">

      <div className={`${cardStyle} mb-6 relative overflow-hidden`} data-aos="fade-down">
        <div className={gradientCircle} />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-gray-900">
            👋 Halo,{' '}
            <span className="text-[#0098AF]">{profile?.username || 'Admin'}</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Selamat datang di admin dashboard M'Class 🎓
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className={`${cardStyle} relative overflow-hidden`} data-aos="fade-up">
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-blue-100', 'text-blue-600', BookOpen)}
            <div>
              <p className="text-sm text-gray-500">Total Kelas</p>
              <h2 className="text-3xl font-bold text-gray-800">{totalKelas}</h2>
            </div>
          </div>
        </div>

        <div className={`${cardStyle} relative overflow-hidden`} data-aos="fade-up" data-aos-delay="100">
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-green-100', 'text-green-600', ClipboardList)}
            <div>
              <p className="text-sm text-gray-500">Total Tugas</p>
              <h2 className="text-3xl font-bold text-gray-800">{totalTugas}</h2>
            </div>
          </div>
        </div>

        <div className={`${cardStyle} relative overflow-hidden`} data-aos="fade-up" data-aos-delay="200">
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-[#FEE2E2]', 'text-[#E74D27]', User)}
            <div>
              <p className="text-sm text-gray-500">Total Pengguna</p>
              <h2 className="text-3xl font-bold text-gray-800">{totalPengguna}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={cardStyle} data-aos="zoom-in">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Total Tugas per Kelas
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={progressData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#6b7280' }} />
              <YAxis tick={{ fill: '#6b7280' }} />
              <Tooltip />
              <Bar dataKey="total" fill={palette.chartBar} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`${cardStyle} relative overflow-hidden`} data-aos="zoom-in-up">
          <div className={gradientCircle} />
          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Pengguna Baru
            </h3>
            <ul className="space-y-3">
              {penggunaBaru.length > 0 ? (
                penggunaBaru.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-3"
                    data-aos="fade-left"
                    data-aos-delay={index * 100}
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-[#E74D27]"></div>
                    <div className="text-sm text-gray-700 flex-1">
                      <span className="font-medium text-gray-900">{item.email}</span>
                      <div className="text-gray-400 text-xs">
                        {new Date(item.created_at).toLocaleString()}
                      </div>
                    </div>
                  </li>
                ))
              ) : (
                <li className="text-gray-400 italic">Belum ada pengguna baru</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
