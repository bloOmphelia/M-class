import React from 'react';

const ModalInfo = ({ isOpen, isEditing, currentClass, onClose, onChange, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl relative">
        <h2 className="text-xl font-bold mb-4">
          {isEditing ? 'Edit Kelas' : 'Tambah Kelas'}
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Nama Kelas</label>
            <input
              type="text"
              name="name"
              value={currentClass.name}
              onChange={onChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Masukkan nama kelas"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Deskripsi</label>
            <textarea
              name="description"
              value={currentClass.description}
              onChange={onChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Masukkan deskripsi kelas"
              rows={3}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Jadwal</label>
            <input
              type="text"
              name="schedule"
              value={currentClass.schedule}
              onChange={onChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Contoh: Senin & Rabu, 10.00 - 11.30"
              required
            />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border text-gray-600 hover:bg-gray-100"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#0098AF] text-white hover:bg-[#017F9B]"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalInfo;
