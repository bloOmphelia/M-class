import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';

const EditProfile = ({ onClose }) => {
  const [name, setName] = useState(localStorage.getItem('username') || '');
  const [profileUrl, setProfileUrl] = useState(localStorage.getItem('avatar_url') || '');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const filePath = `profile_${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage.from('profile-images').upload(filePath, file);
    if (error) {
      console.log('Upload gagal:', error);
      alert('Upload gagal');
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from('profile-images').getPublicUrl(filePath);
    setProfileUrl(urlData.publicUrl);
    setUploading(false);
  };

  const handleSave = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id;

    const { error } = await supabase
      .from('profiles')
      .update({ username: name, avatar_url: profileUrl })
      .eq('id', userId);

    if (!error) {
      localStorage.setItem('username', name);
      localStorage.setItem('avatar_url', profileUrl);
      onClose();
    } else {
      console.log('Gagal menyimpan data:', error);
      alert('Gagal menyimpan data');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Edit Profil</h2>

        <label className="block mb-2 text-sm font-medium">Nama Pengguna</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="block mb-2 text-sm font-medium">Foto Profil</label>
        <input type="file" accept="image/*" onChange={handleUpload} />
        {uploading && <p className="text-sm text-gray-500">Mengunggah...</p>}
        {profileUrl && (
          <img src={profileUrl} alt="Preview" className="mt-3 w-20 h-20 rounded-full object-cover" />
        )}

        <div className="flex justify-end mt-6 gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
            Batal
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#0098AF] text-white rounded hover:bg-[#017F9B]"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
