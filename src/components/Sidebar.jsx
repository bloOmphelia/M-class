import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/images/cls.png';
import {
  LayoutDashboard,
  BookOpen,
  User,
  LogOut,
  Menu,
} from 'lucide-react';
import EditProfile from './EditProfile';

const Sidebar = () => {
  const location = useLocation();
  const role = localStorage.getItem('role');
  const name = localStorage.getItem('username') || 'Nama Pengguna';
  const avatarUrl = localStorage.getItem('avatar_url');
  const [isEditing, setIsEditing] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const mobileRef = useRef(null);

  const links = [];

  if (role === 'guru') {
    links.push(
      { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
      { name: 'Manajemen Kelas', path: '/admin/classes', icon: <User size={20} /> }
    );
  } else if (role === 'murid') {
    links.push(
      { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
      { name: 'Kelas', path: '/classes', icon: <BookOpen size={20} /> }
    );
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileRef.current && !mobileRef.current.contains(event.target)) {
        setIsMobileOpen(false);
      }
    };

    if (isMobileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileOpen]);

  if (!role) return null;

  return (
    <>
      {!isMobileOpen && (
        <div className="lg:hidden fixed top-4 left-4 z-50">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="text-white bg-[#0098AF] p-2 rounded-md shadow"
          >
            <Menu />
          </button>
        </div>
      )}

      <div className="hidden lg:flex group flex-col justify-between min-h-screen w-16 hover:w-64 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] p-4 transition-all duration-300 shadow-md relative overflow-hidden">
        <div>
          <div className="flex items-center gap-2 mt-6 mb-10">
            <img src={Logo} alt="Logo" className="w-10 h-10 object-contain" />
            <h1 className="text-xl font-bold text-white opacity-0 group-hover:opacity-100 transition duration-300">
              M'Class
            </h1>
          </div>

          <nav className="flex flex-col gap-2">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-all
                    ${isActive
                      ? 'bg-white text-[#0098AF]'
                      : 'text-white hover:bg-white/20 hover:text-white'
                    }`}
                >
                  <div className="min-w-[24px]">{link.icon}</div>
                  <span className="opacity-0 group-hover:opacity-100 transition duration-300 truncate">
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <div className="hidden group-hover:flex items-center gap-3 px-2 transition duration-300">
            <img
              src={avatarUrl || '/default-avatar.png'}
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <div className="text-sm font-medium text-white">{name}</div>
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-white underline hover:text-white/90"
              >
                Edit Profile
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = '/login';
            }}
            className="flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium text-[#E74D27] hover:text-white hover:bg-[#E74D27]/80 transition-all"
          >
            <LogOut size={18} />
            <span className="opacity-0 group-hover:opacity-100 transition duration-300 truncate">
              Logout
            </span>
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div
          ref={mobileRef}
          className="lg:hidden fixed top-0 left-0 w-64 h-full bg-gradient-to-br from-[#0098AF] to-[#88D6E0] p-4 shadow-lg z-40 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-10">
              <img src={Logo} alt="Logo" className="w-10 h-10 object-contain" />
              <h1 className="text-xl font-bold text-white">M'Class</h1>
            </div>

            <nav className="flex flex-col gap-2">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-all
                      ${isActive
                        ? 'bg-white text-[#0098AF]'
                        : 'text-white hover:bg-white/20 hover:text-white'
                      }`}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <div className="min-w-[24px]">{link.icon}</div>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 px-2">
              <img
                src={avatarUrl || '/default-avatar.png'}
                alt="avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-medium text-white">{name}</div>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setIsMobileOpen(false);
                  }}
                  className="text-xs text-white underline hover:text-white/90"
                >
                  Edit Profile
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = '/login';
              }}
              className="flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium text-[#E74D27] hover:text-white hover:bg-[#E74D27]/80 transition-all"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {isEditing && <EditProfile onClose={() => setIsEditing(false)} />}
    </>
  );
};

export default Sidebar;