import axios from 'axios';
import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ data, favourite, setFavouriteBooks }) => {
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const handleRemoveBook = async () => {
    try {
      const response = await axios.put(
        "http://localhost:1000/api/v1/remove-book-from-favourite",
        {}, 
        { headers: { ...headers, bookid: data._id } } 
      );
      alert(response.data.message);
      setFavouriteBooks((prevBooks) => prevBooks.filter((book) => book._id !== data._id));

    } catch (error) {
      console.error("Error removing book:", error);
      alert(error.response?.data?.message || "Failed to remove book");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className='h-[480px] w-full md:w-[250px] bg-zinc-800 text-white p-4 flex flex-col justify-between rounded-lg shadow-md'>
        <Link to={`/view-book-details/${data._id}`} className="w-full">
          <div className='bg-zinc-900 rounded flex items-center justify-center h-[50%] w-full'>
            <img src={data.url} alt={data.title} className='h-full max-h-[200px] w-auto object-contain' />
          </div>
          <div className="flex-grow flex flex-col justify-between text-center">
            <h2 className='text-xl text-zinc-100 font-semibold'>{data.title}</h2>
            <p className='text-zinc-400 font-semibold'>{data.author}</p>
          </div>
          <p className='text-zinc-200 font-semibold text-xl mt-2 text-center'>₹{data.price}</p>
        </Link>
        {favourite && (
          <button 
            className='bg-green-400 font-semibold px-3 py-1.5 rounded border border-green-900 text-gray-800 mt-4 w-full text-center hover:bg-green-800 hover:text-gray-200' 
            onClick={handleRemoveBook}
          >
            Remove from Favourites
          </button>
        )}
      </div>
    </div>
  );
};

export default BookCard;