import React from 'react';
import MovieCard from '../components/MovieCard';
import BlurCircle from '../components/BlurCircle';


import { dummyShowsData } from '../assets/assets'; // adjust path if needed



const Favorite = () => {

  const shows = dummyShowsData;
  console.log("Shows from context:", shows);

  return (
    <div className='bg-black relative pt-24 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle top="150px" left="0px" />
      <BlurCircle bottom="50px" right="50px" />
      <h1 className='text-lg font-medium my-4 text-white'>Your Favorite Movies</h1>
      <div className=' bg-black flex flex-wrap max-sm:justify-center gap-8'>
        {shows && shows.length > 0 ? (
          shows.map((movie) => (
            <MovieCard movie={movie} key={movie._id} />
          ))
        ) : (
          <p className='text-white'>No movies available</p>
        )}
      </div>
    </div>
  );
};

export default Favorite;
