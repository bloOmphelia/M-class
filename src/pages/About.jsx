import React from 'react';
import Navbar from '../components/Navbar';
import AboutSection from '../components/AboutSection';
import AboutImg from '../assets/images/abt.jpg';

const About = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <div className="pt-24 px-4 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8">

          <img
            src={AboutImg}
            alt="About Illustration"
            className="hidden lg:block w-1/2 h-auto rounded-xl mt-16"
            data-aos="zoom-in"
            data-aos-duration="1000"
          />

          <div
            className="w-full lg:w-1/2 flex justify-center lg:justify-start"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="w-full max-w-lg">
              <AboutSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
