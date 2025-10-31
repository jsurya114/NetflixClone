import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    if (cardsRef.current) {
      cardsRef.current.addEventListener('wheel', handleWheel);
    }

    return () => {
      if (cardsRef.current) {
        cardsRef.current.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  return (
    <div className="mt-12 mb-8 md:mt-5 md:mb-0">
      <h2 className="mb-2 text-2xl md:text-xl sm:text-[15px] font-medium">
        {title ? title : "Popular on Netflix"}
      </h2>
      <div 
        className="flex gap-2 overflow-x-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
        ref={cardsRef}
      >
        {apiData.map((card, index) => {
          return (
            <Link 
              to={`/player/${card.id}`} 
              className="relative flex-shrink-0 no-underline" 
              key={index}
            >
              <img 
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} 
                alt={card.original_title}
                className="w-60 md:w-[200px] sm:w-[165px] rounded cursor-pointer"
              />
              <p className="absolute bottom-2 right-2 text-white text-sm md:text-xs sm:text-[10px]">
                {card.original_title}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCards;