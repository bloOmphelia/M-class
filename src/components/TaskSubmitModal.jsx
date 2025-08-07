import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';

const TaskSubmitModal = ({ taskId, onClose }) => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile && selectedFile.type.startsWith('image/')) {
      const preview = URL.createObjectURL(selectedFile);
      setPreviewUrl(preview);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleUploadSubmit = async () => {
    const user = await supabase.auth.getUser();
    const userId = user.data.user.id;

    if (!file) return alert('Pilih file dulu ya!');

    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}_${taskId}_${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('tugas')
      .upload(filePath, file);

    if (uploadError) {
      console.error(uploadError);
      return alert('Upload gagal!');
    }

    const { data } = supabase.storage.from('tugas').getPublicUrl(filePath);
    const fileUrl = data.publicUrl;

    const { error: insertError } = await supabase.from('submissions').insert({
      user_id: userId,
      task_id: taskId,
      file_url: fileUrl,
    });

    if (insertError) {
      console.error(insertError);
      return alert('Gagal simpan data!');
    }

    alert('Tugas berhasil dikumpulkan!');
    onClose();
  };

  return (
    <div className="p-4 border rounded-lg bg-white">
      <h2 className="text-lg font-bold mb-2 text-[#082846]">Kumpulkan Tugas</h2>

      <input type="file" onChange={handleFileChange} className="mb-2" />

      {file && (
        <p className="text-sm text-[#017F9B] mb-2">
          File dipilih: <strong>{file.name}</strong>
        </p>
      )}

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          className="max-h-40 mb-2 border rounded"
        />
      )}

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleUploadSubmit}
          className="bg-[#E74D27] hover:bg-[#c74422] text-white px-4 py-2 rounded transition"
        >
          Kumpulkan
        </button>
        <button
          onClick={onClose}
          className="bg-[#DBEDF1] hover:bg-[#b7e5eb] text-[#082846] px-4 py-2 rounded transition"
        >
          Batal
        </button>
      </div>
    </div>
  );
};

export default TaskSubmitModal;
