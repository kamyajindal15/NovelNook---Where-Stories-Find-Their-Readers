import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from '../Loader/Loader';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { GrLanguage } from "react-icons/gr";
import { FaCartArrowDown, FaHeart } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
import {FaEdit} from "react-icons/fa";
import { useSelector } from 'react-redux';

const ViewBookDetails = () => {
    const { id } = useParams();
    const [Data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const role = useSelector((state) => state.auth.role);
    const navigate = useNavigate();
    useEffect(() => {
        const fetch = async () => {
            try {
                const response = await axios.get(`http://localhost:1000/api/v1/get-book-by-id/${id}`);
                setData(response.data.data);
            } catch (error) {
                console.error("Error fetching book:", error);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [id]);

    const headers = {
        id: localStorage.getItem("id"),
        authorization: `Bearer ${localStorage.getItem("token")}`,
        bookid: id,
    };

    const handleDelete = async () => {
        try {
            await axios.delete("http://localhost:1000/api/v1/delete-book", { headers });
            alert("Book Deleted Successfully");
            navigate("/all-books"); // Redirect after deletion
        } catch (error) {
            console.error("Error deleting book:", error);
        }
    };

    const handleFavourite = async () => {
        try {
            const response = await axios.put("http://localhost:1000/api/v1/add-book-to-favourite", {}, { headers });
            alert(response.data.message);
        } catch (error) {
            console.error("Error adding to favourites:", error);
        }
    };

    const handleAddToCart = async () => {
        try {
            const response = await axios.put("http://localhost:1000/api/v1/add-to-cart", {}, { headers });
            alert(response.data.message);
        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    if (loading) {
        return (
            <div className="h-screen bg-zinc-900 flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    return (
        <>
            {Data && (
                <div className='px-4 md:px-12 py-8 bg-zinc-900 flex flex-col md:flex-row gap-8'>
                    <div className='w-full lg:w-3/6 gap-8'>
                        <div className='bg-zinc-800 flex flex-col lg:flex-row justify-around py-8 rounded'>
                            <img src={Data.url} alt={Data.title} className="h-[50vh] md:h-[60vh] lg:h-[70vh] rounded" />
                            {isLoggedIn && role === "user" && (
                                <div className='flex flex-row lg:flex-col items-center justify-between lg:justify-start mt-4 lg:mt-0 w-full gap-4'>
                                    <button className='flex items-center justify-center gap-2 bg-white text-red-600 w-full py-3 rounded-md lg:w-auto lg:bg-transparent lg:mt-8 border border-red-600 h-14 px-4' onClick={handleFavourite}>
                                        <FaHeart className='text-3xl' />
                                        <span className='lg:hidden text-xl'>Add to Favourites</span>
                                    </button>
                                    <button className='flex items-center justify-center gap-2 bg-white text-blue-600 w-full py-3 rounded-md lg:w-auto lg:bg-transparent lg:mt-8 border border-blue-600 h-14 px-4' onClick={handleAddToCart}>
                                        <FaCartArrowDown className='text-3xl' />
                                        <span className='lg:hidden text-xl'>Add to Cart</span>
                                    </button>
                                </div>
                            )}
                            {isLoggedIn && role === "admin" && (
                                <div className='flex flex-row lg:flex-col items-center justify-between lg:justify-start mt-4 lg:mt-0 w-full gap-4'>
                                    <Link to={`/update-book/${id}`} className='flex items-center justify-center gap-2 bg-white text-blue-600 w-full py-3 rounded-md lg:w-auto lg:bg-transparent lg:mt-8 border border-blue-600 h-14 px-4'>
                                        <FaEdit className='text-3xl' />
                                        <span className='lg:hidden text-xl'>Edit Book</span>
                                    </Link>
                                    <button className='flex items-center justify-center gap-2 bg-white text-red-600 w-full py-3 rounded-md lg:w-auto lg:bg-transparent lg:mt-8 border border-red-600 h-14 px-4' onClick={handleDelete}>
                                        <MdDelete className='text-3xl' />
                                        <span className='lg:hidden text-xl'>Delete Book</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className='p-4 w-full lg:w-3/6'>
                        <h1 className='text-4xl text-zinc-300 font-semibold'>{Data.title}</h1>
                        <p className='text-zinc-400 mt-1'>by {Data.author}</p>
                        <p className='text-zinc-300 mt-4'>{Data.description}</p>
                        <p className='text-zinc-400 mt-4 flex items-center'>
                            <GrLanguage className='me-3' />{Data.language}
                        </p>
                        <p className='text-zinc-100 mt-4 text-3xl font-semibold'>Price: ₹{Data.price}</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default ViewBookDetails;