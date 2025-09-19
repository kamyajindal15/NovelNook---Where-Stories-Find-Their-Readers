import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='h-auto md:h-[75vh] flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-20 py-10 md:py-0'>
      <div className='w-full md:w-3/6 flex flex-col items-center md:items-start justify-center text-center md:text-left'>
        <h1 className='text-4xl lg:text-6xl font-semibold text-yellow-50 leading-tight'>
          Where Stories Find Their Readers
        </h1>
        <p className='mt-4 text-xl text-zinc-300 leading-relaxed'>
          Turn every page into an adventure - Whether you're seeking inspiration, thrilling entertainment, or a heartwarming escape, NovelNook brings you a world of books to explore, collect, and cherish!📚✨
        </p>
        <Link to='all-books' className='mt-6 md:mt-8 text-yellow-50 text-xl lg:text-2xl font-semibold border border-blue-700 px-8 py-3 hover:bg-zinc-800 rounded-full'>
          Discover Books
        </Link>
      </div>
      <div className='w-full md:w-3/6 flex items-center justify-center mt-8 md:mt-0'> 
        <img src="img1.jpg" alt="Hero" className='w-[90%] md:w-auto max-h-[50vh] md:max-h-[70vh] object-contain' />
      </div>
    </div>
  );
}

export default Hero;