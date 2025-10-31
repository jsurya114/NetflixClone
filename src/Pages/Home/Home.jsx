import React from "react";
import Navbar from '../../Componenets/Navbar/Navbar.jsx';
import TitleCards from "../../Componenets/TitleCards/TitleCards.jsx";
import Footer from "../../Componenets/Footer/Footer.jsx";

import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      
      <div className="relative">
        <img
          src={hero_banner}
          alt="Hero Banner"
          className="w-full"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 75%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 75%)'
          }}
        />
        
        <div className="absolute w-full pl-[6%] md:pl-[4%] bottom-10 sm:bottom-16 md:bottom-12 lg:bottom-16">
          <img
            src={hero_title}
            alt="Title"
            className="w-[90%] max-w-[420px] mb-4 sm:mb-8 md:mb-3 sm:w-[40%] hidden sm:block"
          />
          
          <p className="max-w-[700px] text-sm sm:text-base md:text-xs mb-3 sm:mb-5 md:mb-3">
            Discovering his ties to a secret ancient order, a young man living in modern Istanbul embarks on a quest to save the city from an immortal enemy.
          </p>
          
          <div className="flex gap-2 sm:gap-3 mb-12 sm:mb-8 lg:mb-12">
            <button className="border-0 outline-none py-1 px-2 sm:py-2 sm:px-5 inline-flex items-center gap-1 sm:gap-2 text-[10px] sm:text-[15px] font-semibold bg-white text-black rounded hover:bg-white/75 transition-colors cursor-pointer">
              <img src="https://cdn-icons-png.flaticon.com/512/0/375.png" alt="" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              Play
            </button>
            <button className="border-0 outline-none py-1 px-2 sm:py-2 sm:px-5 inline-flex items-center gap-1 sm:gap-2 text-[10px] sm:text-[15px] font-semibold bg-[#6d6d6eb3] text-white rounded hover:bg-[#6d6d6e66] transition-colors cursor-pointer">
              <img src="https://cdn-icons-png.flaticon.com/512/471/471662.png" alt="" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              More Info
            </button>
          </div>
          
          <div className="hidden lg:block">
            <TitleCards />
          </div>
        </div>
      </div>
      
      <div className="pl-[6%] md:pl-[4%]">
        <TitleCards title="Blockbuster Movies" category="top_rated" />
        <TitleCards title="Only on Netflix" category="popular" />
        <TitleCards title="Upcoming" category="upcoming" />
        <TitleCards title="Top picks for You" category="now_playing" />
      </div>
      
      <Footer />
    </div>
  );
};

export default Home;