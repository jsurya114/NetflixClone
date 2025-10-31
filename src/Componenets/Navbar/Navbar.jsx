import React, { useRef, useEffect, useState } from "react";


// import logo from '../../assets/logo.png'
// import search_icon from '../../assets/search_icon.svg'
// import bell_icon from '../../assets/bell_icon.svg'
// import profile_img from '../../assets/profile_img.png'
// import caret_icon from '../../assets/caret_icon.svg'
import { logout } from "../../firebase";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  

  return (
    <div
      className={`w-full px-[6%] sm:px-[4%] py-5 flex justify-between items-center fixed top-0 left-0 text-sm text-[#e5e5e5] z-10 transition-all duration-300 ${
        isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      {/* Left Section */}
      <div className="flex items-center gap-8 sm:gap-12">
        {/* Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
          className="w-20 h-5 sm:w-[90px] sm:h-[25px]"
        />
        
        {/* Navigation Menu */}
        <ul className="hidden md:flex list-none gap-5">
          <li className="cursor-pointer hover:text-gray-300 transition-colors">Home</li>
          <li className="cursor-pointer hover:text-gray-300 transition-colors">TV Shows</li>
          <li className="cursor-pointer hover:text-gray-300 transition-colors">New & Popular</li>
          <li className="cursor-pointer hover:text-gray-300 transition-colors">My List</li>
          <li className="cursor-pointer hover:text-gray-300 transition-colors">Browse by Languages</li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex gap-3 sm:gap-5 items-center">
        {/* Search Icon */}
        <svg
          className="w-5 h-5 cursor-pointer hover:opacity-80 transition-opacity"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
            clipRule="evenodd"
          />
        </svg>

        {/* Children Text */}
        <p className="hidden sm:block cursor-pointer hover:text-gray-300 transition-colors">Children</p>

        {/* Bell Icon */}
        <svg
          className="w-5 h-5 cursor-pointer hover:opacity-80 transition-opacity"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
        </svg>

        {/* Profile Dropdown */}
        <div className="flex items-center gap-2 cursor-pointer relative group">
          {/* Profile Image */}
          <img
            src="https://i.pinimg.com/originals/0d/dc/ca/0ddccae723d85a703b798a5e682c23c1.png"
            alt="Profile"
            className="rounded w-7 h-7 sm:w-[35px] sm:h-[35px]"
          />
          
          {/* Caret Icon */}
          <svg
            className="w-3 h-3 transition-transform group-hover:rotate-180"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>

          {/* Dropdown */}
          <div className="hidden group-hover:block absolute top-full right-0 w-max bg-[#191919] px-6 py-5 rounded-sm z-10 mt-3">
            <p
              onClick={logout}
              className="text-[13px] cursor-pointer underline hover:text-gray-300 transition-colors"
            >
              Sign Out of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;