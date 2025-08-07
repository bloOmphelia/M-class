import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Dashboard = () => {
  const [totalClasses, setTotalClasses] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [inCompletedTasks, setInCompletedTasks] = useState(0);
  const [activities, setActivities] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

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
    fetchData();
  }, []);

  const fetchData = async () => {
  const { data: classes } = await supabase.from('classes').select('*');
  setTotalClasses(classes?.length || 0);

  const { data: tasks } = await supabase.from('task').select('*');
  setTotalTasks(tasks?.length || 0);

  const { data: submissions } = await supabase
    .from('submissions')
    .select('task_id');
  const submittedTaskIds = new Set(submissions?.map((s) => s.task_id));
  const completed = tasks?.filter((task) => submittedTaskIds.has(task.id))
    .length;

  setCompletedTasks(completed || 0);
  setInCompletedTasks((tasks?.length || 0) - (completed || 0));

  const { data: subs } = await supabase
    .from('submissions')
    .select('submitted_at, task_id')
    .order('submitted_at', { ascending: false })
    .limit(5);

  const taskIds = subs.map((s) => s.task_id).filter(Boolean); 

if (taskIds.length === 0) {
  setActivities([]);
  return;
}

const { data: relatedTasks } = await supabase
  .from('task')
  .select('id, title, classid')
  .in('id', taskIds);

const merged = subs.map((sub) => {
  const task = relatedTasks?.find((t) => t.id === sub.task_id);
  return {
    submitted_at: sub.submitted_at,
    task: task || {},
  };
});

setActivities(merged);

};

  const cardStyle =
    'bg-white p-6 rounded-2xl border border-[#B7E5EB] shadow-md hover:shadow-xl transition-all duration-300';

  const iconStyle = (bg, color, Icon) => (
    <div className={`p-3 rounded-full ${bg} ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
  );

  const gradientCircle = `absolute -top-6 -right-6 w-28 h-28 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] opacity-30 rounded-full blur-2xl z-0`;

  return (
    <div className="px-6 py-6 bg-[#DBEDF1] min-h-screen">
      <div className="w-full bg-white px-6 py-6 border-b border-[#88D6E0] rounded mb-6" data-aos="fade-down">
        <h1 className="text-2xl font-bold text-[#082846]">
          👋 Hi, <span className="text-[#0098AF]">{profile?.username}</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Welcome back to your learning dashboard at M'Class 🎓
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div data-aos="fade-up" className={`${cardStyle} relative overflow-hidden`}>
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-[#DBEDF1]', 'text-[#0098AF]', BookOpen)}
            <div>
              <p className="text-sm text-gray-500">Total Kelas</p>
              <h2 className="text-3xl font-bold text-[#082846]">{totalClasses}</h2>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className={`${cardStyle} relative overflow-hidden`}>
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-[#DBEDF1]', 'text-orange-700', ClipboardList)}
            <div>
              <p className="text-sm text-gray-500">Total Tugas</p>
              <h2 className="text-3xl font-bold text-[#082846]">{totalTasks}</h2>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="200" className={`${cardStyle} relative overflow-hidden`}>
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-[#DBEDF1]', 'text-green-700', CheckCircle)}
            <div>
              <p className="text-sm text-gray-500">Tugas Selesai</p>
              <h2 className="text-3xl font-bold text-[#082846]">{completedTasks}</h2>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="300" className={`${cardStyle} relative overflow-hidden`}>
          <div className={gradientCircle} />
          <div className="flex items-center space-x-4 relative z-10">
            {iconStyle('bg-[#DBEDF1]', 'text-red-700', AlertCircle)}
            <div>
              <p className="text-sm text-gray-500">Tugas Belum Selesai</p>
              <h2 className="text-3xl font-bold text-[#082846]">{inCompletedTasks}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div data-aos="zoom-in" className={`${cardStyle}`}>
          <h3 className="text-lg font-semibold text-[#082846] mb-4">
            Statistik Tugas
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                dataKey="value"
                data={[
                  { name: 'Selesai', value: completedTasks },
                  { name: 'Belum Selesai', value: inCompletedTasks },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                label
              >
                <Cell fill="#1EB2C3" />
                <Cell fill="#E74D27" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div data-aos="zoom-in" className={`${cardStyle} relative overflow-hidden`}>
          <div className={gradientCircle} />
          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-[#082846] mb-4">
              Aktivitas Terbaru
            </h3>
            <ul className="space-y-3">
              {activities.length > 0 ? (
              activities.map((act, index) => (
                <li key={index} className="flex items-start justify-between space-x-3">
                  <div className="flex space-x-3">
                    <div className="w-2 h-2 mt-2 rounded-full bg-[#0098AF]"></div>
                    <div className="text-sm text-gray-700 flex-1">
                      <span>
                        Mengumpulkan tugas{' '}
                        <span className="font-medium text-[#082846]">
                          "{act.task.title}"
                        </span>
                      </span>
                      <div className="text-gray-400 text-xs">
                        {new Date(act.submitted_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                        <Link to={`/classes/${act.task.classid}`} className="text-[#0098AF] hover:underline">
                    Lihat Tugas
                  </Link>
                </li>
                  ))
                    ) : (
                  <li className="text-gray-400 italic">Belum ada aktivitas</li>
                )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
