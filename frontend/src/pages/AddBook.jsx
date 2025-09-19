import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddBook = () => {
  const [book, setBook] = useState({
    url: '',
    title: '',
    author: '',
    price: '',
    description: '',
    language: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:1000/api/v1/add-book", book, { headers });
      alert(response.data.message);
      navigate("/all-books");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='bg-zinc-900 px-4 py-8 min-h-screen flex items-center justify-center'>
      <div className='bg-zinc-800 p-6 rounded-lg shadow-lg w-full max-w-md'>
        <h1 className='text-2xl font-semibold text-white text-center mb-4'>Add a New Book</h1>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <input type='text' name='url' placeholder='Image URL' value={book.url} onChange={handleChange} className='w-full p-2 rounded bg-black text-white' required />
          <input type='text' name='title' placeholder='Title' value={book.title} onChange={handleChange} className='w-full p-2 rounded bg-black text-white' required />
          <input type='text' name='author' placeholder='Author' value={book.author} onChange={handleChange} className='w-full p-2 rounded bg-black text-white' required />
          <input type='number' name='price' placeholder='Price' value={book.price} onChange={handleChange} className='w-full p-2 rounded bg-black text-white' required />
          <textarea name='description' placeholder='Description' value={book.description} onChange={handleChange} className='w-full p-2 rounded bg-black text-white h-24 resize-none' required></textarea>
          <input type='text' name='language' placeholder='Language' value={book.language} onChange={handleChange} className='w-full p-2 rounded bg-black text-white' required />
          <button type='submit' className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition-all duration-300' disabled={loading}>
            {loading ? 'Adding...' : 'Add Book'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
