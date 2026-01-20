import React from 'react';
import Navbar from './Navbar';
import {motion} from "framer-motion"
import './header.css';

const Header = () => {
  return (
    <div className="relative">

      {/* Navbar OUTSIDE the header image block */}
      <Navbar />
      

      {/* Header Background Block */}
      <motion.div  
      initial ={{opacity: 0,y:100}}
      transition ={{duration : 1.5 }}
      whileInView={{opacity:1 ,y:0}}
      viewport={{once:true}}
      className="headerimg min-h-screen mb-4 bg-cover bg-center flex flex-col w-full">
        
        {/* Header Content */}
        <div className="container text-center mx-auto py-10 px-6 md:px-20 lg:px-32 text-white">
          
          <h2 className="text-5xl sm:text-6xl md:text-[82px] font-semibold max-w-3xl mx-auto pt-20 leading-tight">
            Explore homes that fit your dreams
          </h2>

          {/* Buttons */}
          <div className="flex justify-center gap-6 mt-16">
            <a
              href="#Projects"
              className="border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition"
            >
              Projects
            </a>

            <a
              href="#Contact"
              className="bg-blue-400 px-8 py-3 rounded hover:bg-blue-500 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default Header;
