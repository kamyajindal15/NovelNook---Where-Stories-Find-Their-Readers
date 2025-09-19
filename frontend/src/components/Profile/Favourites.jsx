import axios from 'axios';
import React, { useEffect, useState } from 'react';
import BookCard from '../BookCard/BookCard';

const Favourites = () => {
  const [FavouriteBooks, setFavouriteBooks] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-favourite-books", { headers });
        setFavouriteBooks(response.data.data);
      } catch (error) {
        console.error("Error fetching favourites:", error);
      }
    };
    fetchFavourites();
  }, []);

  return (
    <div className="p-6">
      {FavouriteBooks.length > 0 ? (
        <div>
          <h1 className='text-3xl lg:text-2xl font-semibold text-zinc-100 mb-6'>Your Favourite Books</h1>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8'>
            {FavouriteBooks.map((items, i) => (
              <div key={i} className="p-4">
                <BookCard data={items} favourite={true} setFavouriteBooks={setFavouriteBooks} />
              </div>
            ))}
          </div>

        </div>
      ) : (
        <div className='bg-zinc-100 px-12 h-screen py-8 w-full flex items-center justify-center flex-col'>
          <h1 className='text-3xl lg:text-4xl font-semibold text-zinc-900'>No Books Added To Favourites Yet</h1>
          <img src="fav.png" alt="Empty Favourites" className='mt-10' />
        </div>
      )}
    </div>
  );
};

export default Favourites;
