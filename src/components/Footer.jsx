import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t py-4 text-center text-sm text-gray-500 w-full">
      <p>&copy; {new Date().getFullYear()} <span className="text-[#0098AF] font-semibold">M'Class</span>. All rights reserved.</p>
    </footer>
  );
};


export default Footer;
