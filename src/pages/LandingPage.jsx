import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroImage from '../assets/images/landingpage.jpg';
import ContactSection from '../components/ContactSection';
import AboutSection from '../components/AboutSection';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#B7E5EB] flex flex-col">
      <Navbar />

      <main className="min-h-screen flex-1 flex items-center justify-center px-4 sm:px-6 py-20 bg-[#B7E5EB] overflow-x-hidden">
  <div className="relative w-full max-w-7xl bg-white rounded-3xl shadow-xl p-6 sm:p-10 md:p-20 flex flex-col gap-12 sm:gap-16">


          <div className="absolute -top-10 -left-10 w-56 h-56 sm:w-72 sm:h-72 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] opacity-30 rounded-full blur-2xl z-0" />
          <div className="absolute -bottom-10 -right-10 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-[#017F9B] to-[#B7E5EB] opacity-30 rounded-full blur-xl z-0" />

          <div className="relative z-10">
            <div className="flex flex-col-reverse md:flex-row items-center gap-10 sm:gap-12">

              <div className="flex-1 text-center md:text-left" data-aos="fade-right" data-aos-duration="1000">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#082846] mb-4 sm:mb-6 leading-tight">
                  Manage your classroom with ease
                </h2>
                <p className="text-[#017F9B] mb-6 sm:mb-8 text-base sm:text-lg">
                  Buat, kelola, dan pantau tugas serta aktivitas kelas secara efisien.
                </p>
                <Link
                  to="/register"
                  className="inline-block bg-[#0098AF] text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-base sm:text-lg hover:bg-[#017F9B] transition"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  Get Started
                </Link>
              </div>

              <div className="flex-1 w-full" data-aos="zoom-in" data-aos-duration="1000">
                <img src={HeroImage} alt="Hero" className="w-full rounded-xl" />
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="300" className="mt-12 sm:mt-16">
              <AboutSection />
            </div>
            <div data-aos="fade-up" data-aos-delay="400" className="mt-10 sm:mt-12">
              <ContactSection />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
