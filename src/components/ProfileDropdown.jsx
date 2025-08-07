import React, { useState } from 'react';
import EditProfile from './EditProfile';

const ProfileDropdown = () => {
  const name = localStorage.getItem('username') || 'Nama Pengguna';
  const profileUrl = localStorage.getItem('avatar_url') || '/default-profile.png';
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover:bg-gray-100">
        <img
          src={profileUrl}
          alt="Foto Profil"
          className="w-10 h-10 rounded-full object-cover border border-gray-300"
        />
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-gray-800">{name}</p>
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs text-indigo-500 hover:underline"
          >
            Edit Profil
          </button>
        </div>
      </div>

      <EditProfile isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default ProfileDropdown;
