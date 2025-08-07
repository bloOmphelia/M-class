import React from 'react';

const TaskModal = ({ task, setTask, onClose, onSubmit, isEditing }) => {
  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md border border-[#B7E5EB]">
        <h2 className="text-xl font-semibold mb-4 text-[#082846]">
          {isEditing ? 'Edit Tugas' : 'Tambah Tugas'}
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="mb-4">
            <label className="block mb-1 text-[#082846] font-medium">Judul</label>
            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              className="w-full border border-[#88D6E0] px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0098AF]"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-[#082846] font-medium">Deskripsi</label>
            <textarea
              name="description"
              value={task.description}
              onChange={handleChange}
              className="w-full border border-[#88D6E0] px-3 py-2 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#0098AF]"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block mb-1 text-[#082846] font-medium">Deadline</label>
            <input
              type="date"
              name="deadline"
              value={task.deadline}
              onChange={handleChange}
              className="w-full border border-[#88D6E0] px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0098AF]"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#DBEDF1] text-[#082846] rounded-md hover:bg-[#B7E5EB] transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#0098AF] text-white rounded-md hover:bg-[#017F9B] transition"
            >
              {isEditing ? 'Simpan Perubahan' : 'Tambah'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
