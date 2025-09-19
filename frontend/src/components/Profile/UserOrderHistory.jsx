import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';

const UserOrderHistory = () => {
  const [OrderHistory, setOrderHistory] = useState(null);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-order-history", { headers });
        console.log("Order History Data:", response.data.data);
        setOrderHistory(response.data.data || []); 
      } catch (error) {
        console.error("Error fetching order history:", error);
        setOrderHistory([]); 
      }
    };
    fetch();
  }, []);

  return (
    <>
      {!OrderHistory ? (
        <div className='flex items-center justify-center h-[100%]'><Loader /></div>
      ) : OrderHistory.length === 0 ? (
        <div className="flex-1 flex items-center justify-center flex-col">
          <h1 className="text-3xl lg:text-4xl font-semibold text-zinc-100">No Orders Placed Yet</h1>
          <img src="/order.svg" alt="Empty Cart" className="h-[20vh] mb-8" />
        </div>
      ) : (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl font-semibold text-zinc-300 mb-8'>Your Order History</h1>
          <div className='hidden md:block'>
            <div className='mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2'>
              <div className='w-[3%] text-center'>Sr.</div>
              <div className='w-[22%] text-center'>Books</div>
              <div className='w-[45%] text-center'>Description</div>
              <div className='w-[9%] text-center'>Price</div>
              <div className='w-[16%] text-center'>Status</div>
              <div className='w-none md:w-[5%] hidden md:block text-center'>Mode</div>
            </div>
          </div>

          {/* Mobile View - Cards */}
          <div className='md:hidden flex flex-col gap-4'>
            {OrderHistory.map((items, i) => (
              <div key={i} className='bg-zinc-800 w-full rounded-lg p-4 hover:bg-zinc-900 hover:cursor-pointer flex flex-col gap-2'>
                <div className='flex justify-between items-center'>
                  <h1 className='text-xl font-semibold'>Order #{i + 1}</h1>
                  <p 
                    className={`text-sm font-semibold 
                      ${items.status === "Order Placed" ? "text-green-500" : 
                        items.status === "Out For Delivery" ? "text-yellow-500" : 
                        items.status === "Canceled" ? "text-red-600" : "text-blue-500"}`}
                  >
                    {items.status}
                  </p>
                </div>
                <div>
                  {items.book ? (
                    <Link to={`/view-book-details/${items.book._id}`} className='text-lg text-blue-400 hover:underline'>
                      {items.book.title}
                    </Link>
                  ) : (
                    <span className="text-red-500">Book Not Found</span>
                  )}
                </div>
                <div>
                  {items.book ? (
                    <p className='text-zinc-400 text-sm'>{items.book.description.slice(0, 50)}...</p>
                  ) : (
                    <span className="text-red-500">No Description</span>
                  )}
                </div>
                <div className='flex justify-between items-center'>
                  <p className='text-lg font-semibold'>₹ {items.book ? items.book.price : "N/A"}</p>
                  <p className='text-sm text-zinc-400'>COD</p>
                </div>
              </div>
            ))}
          </div>
          <div className='hidden md:block'>
            {OrderHistory.map((items, i) => (
              <div 
                className='bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer' 
                key={i}
              >
                <div className='w-[3%] text-center'>{i + 1}</div>
                <div className='w-[22%] text-center'>
                  {items.book ? (
                    <Link to={`/view-book-details/${items.book._id}`} className='hover:text-blue-500'>
                      {items.book.title}
                    </Link>
                  ) : (
                    <span className="text-red-500">Book Not Found</span>
                  )}
                </div>
                <div className='w-[45%]'>
                  {items.book ? (
                    <h1>{items.book.description.slice(0, 50)}...</h1>
                  ) : (
                    <span className="text-red-500">No Description</span>
                  )}
                </div>
                <div className='w-[9%] text-center'>
                  {items.book ? `₹ ${items.book.price}` : "N/A"}
                </div>
                <div className='w-[16%] text-center font-semibold'>
                  <span
                    className={`${
                      items.status === "Order Placed" ? "text-green-500" : 
                      items.status === "Out For Delivery" ? "text-yellow-500" : 
                      items.status === "Canceled" ? "text-red-600" : "text-blue-500"
                    }`}
                  >
                    {items.status}
                  </span>
                </div>
                <div className='w-none md:w-[5%] hidden md:block text-center text-sm text-zinc-400'>COD</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default UserOrderHistory;