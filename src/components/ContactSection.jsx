import React from 'react';

const ContactSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20" id="contact">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#082846] mb-4">Contact Us</h2>
        <p className="text-[#082846]/70 mb-8">Ada pertanyaan atau butuh bantuan? Kirim pesan ke kami!</p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Nama"
            className="p-4 border border-gray-300 rounded-md w-full"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-4 border border-gray-300 rounded-md w-full"
          />
          <textarea
            placeholder="Pesan"
            className="p-4 border border-gray-300 rounded-md md:col-span-2 w-full h-32"
          ></textarea>
          <button
            type="submit"
            className="bg-[#E74D27] text-white px-6 py-3 rounded-md hover:bg-[#017F9B] transition md:col-span-2"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
