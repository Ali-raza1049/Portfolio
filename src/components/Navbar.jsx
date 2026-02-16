import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="w-full fixed top-0 z-50 bg-[#0B1120]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-purple-400">
          Ali Raza <span className="text-white">✨</span>
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li className="hover:text-white cursor-pointer"><a href="#home">Home</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#about">About</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#skills">Skills</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#projects">Projects</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#contact">Contact</a></li>
        </ul>

        
        <button className="hidden md:block bg-linear-to-r from-purple-500 to-indigo-500 px-5 py-2 rounded-xl text-white font-medium hover:opacity-90 transition">
          Hire Me
        </button>

        
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-gray-300 focus:outline-none">
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-[#0B1120]/90 backdrop-blur-md px-6 py-4 flex flex-col gap-4 text-gray-300">
          <li className="hover:text-white cursor-pointer"><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li className="hover:text-white cursor-pointer"><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          <button className="bg-linear-to-r from-purple-500 to-indigo-500 px-5 py-2 rounded-xl text-white font-medium hover:opacity-90 transition mt-2">
            Hire Me
          </button>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
