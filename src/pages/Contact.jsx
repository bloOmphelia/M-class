import React from 'react';
import Navbar from '../components/Navbar';
import ContactSection from '../components/ContactSection';
import contactImg from '../assets/images/contact.jpg';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <div className="pt-24 px-4 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div data-aos="fade-right" data-aos-duration="1000" className="w-full flex justify-center lg:justify-start">
          <div className="w-full max-w-lg">
            <ContactSection />
          </div>
        </div>
        
        <img
          src={contactImg}
          alt="Contact Illustration"
          className="hidden lg:block w-full h-auto rounded-xl mt-10"
          data-aos="zoom-in"
          data-aos-duration="1000"
        />
      </div>
    </div>
  );
};

export default Contact;
