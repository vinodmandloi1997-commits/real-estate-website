import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';

const Navbar = () => {
  const [ShowMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (ShowMobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [ShowMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-[9999]">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        
        {/* Logo */}
        <img src={assets.logo} alt="logo" className="w-28" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Header" className="cursor-pointer hover:text-gray-300">Home</a>
          <a href="#About" className="cursor-pointer hover:text-gray-300">About</a>
          <a href="#Projects" className="cursor-pointer hover:text-gray-300">Projects</a>
          <a href="#Testimonials" className="cursor-pointer hover:text-gray-300">Testimonials</a>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-white text-black px-8 py-2 rounded-full">
          Sign Up
        </button>

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setShowMobileMenu(true)}
          src={assets.menu_icon}
          className="md:hidden w-7 cursor-pointer"
          alt="menu icon"
        />
      </div>

      {/* ------ Mobile Menu ------ */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen bg-white shadow-lg transition-all duration-300
        ${ShowMobileMenu ? 'w-64 pointer-events-auto' : 'w-0 pointer-events-none'}`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            onClick={() => setShowMobileMenu(false)}
            src={assets.cross_icon}
            className="w-6"
            alt="close icon"
          />
        </div>

        {/* Mobile Nav Items */}
        <ul className="flex flex-col items-center gap-4 mt-5 px-5 text-lg font-medium">
          <a href="#Header" onClick={() => setShowMobileMenu(false)} className="px-4 py-2 rounded-full hover:bg-gray-100 w-full text-center">Home</a>
          <a href="#About" onClick={() => setShowMobileMenu(false)} className="px-4 py-2 rounded-full hover:bg-gray-100 w-full text-center">About</a>
          <a href="#Projects" onClick={() => setShowMobileMenu(false)} className="px-4 py-2 rounded-full hover:bg-gray-100 w-full text-center">Projects</a>
          <a href="#Testimonials" onClick={() => setShowMobileMenu(false)} className="px-4 py-2 rounded-full hover:bg-gray-100 w-full text-center">Testimonials</a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
