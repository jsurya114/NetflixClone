import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import back_arrow_icon from '../../assets/back_arrow_icon.png';


const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();


  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
           Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`

    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='h-screen flex flex-col justify-center items-center relative'>
      {/* Back Arrow */}
      <img 
        src={back_arrow_icon} 
        alt="Back" 
        onClick={() => { navigate(-2) }}
        className='absolute top-5 left-5 w-12 cursor-pointer hover:opacity-80 transition-opacity z-10'
      />
      
      {/* Video Player */}
      <iframe 
        width='90%' 
        height='90%' 
        src={`https://www.youtube.com/embed/${apiData.key}`} 
        title='trailer' 
        frameBorder='0' 
        allowFullScreen
        className='rounded-[10px]'
      />
      
      {/* Player Info */}
      <div className="flex items-center justify-between w-[90%] mt-4">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;