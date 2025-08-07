import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/images/cls.png';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/50 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2">
            <img src={Logo} alt="M'Class Logo" className="h-8 w-8 object-contain" />
            <span className="text-2xl font-bold text-[#0098AF]">M'Class</span>
          </div>

          <div className="hidden md:flex gap-8 text-[#082846] font-medium">
            <Link to="/" className="hover:text-[#017F9B] transition">Home</Link>
            <Link to="/about" className="hover:text-[#017F9B] transition">About</Link>
            <Link to="/contact" className="hover:text-[#017F9B] transition">Contact</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-[#082846] hover:text-[#017F9B] font-medium">Login</Link>
          <Link
            to="/register"
            className="bg-[#0098AF] text-white px-4 py-2 rounded-lg hover:bg-[#017F9B] transition"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
