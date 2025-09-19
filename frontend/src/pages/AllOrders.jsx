import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from "../components/Loader/Loader";
import { Link } from 'react-router-dom';
import { ImNewTab } from "react-icons/im";
import { useNavigate } from "react-router-dom";

const AllOrders = () => {
  const [AllOrders, setAllOrders] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState({});
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-all-orders", { headers });
        console.log("All Orders Data:", response.data.data);
        setAllOrders(response.data.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setAllOrders([]);
      }
    };
    fetch();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:1000/api/v1/update-status/${orderId}`, { status: newStatus }, { headers });
      setAllOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
      setSelectedStatus({ ...selectedStatus, [orderId]: newStatus });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      default: return "text-gray-400";
    }
  };

  const handleClick = (userId) => {
    if (userId) {
      navigate(`/user-information/${userId}`);
    } else {
      console.error("User ID is missing");
    }
  };

  return (
    <>
      {!AllOrders ? (
        <div className='flex items-center justify-center h-[100%]'><Loader /></div>
      ) : AllOrders.length === 0 ? (
        <div className="flex-1 flex items-center justify-center flex-col">
          <h1 className="text-3xl lg:text-4xl font-semibold text-zinc-100">No Orders Available</h1>
          <img src="/order.svg" alt="No Orders" className="h-[20vh] mb-8" />
        </div>
      ) : (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl font-semibold text-zinc-300 mb-8'>All Orders</h1>

          <div className='hidden md:block'>
            <div className='mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2'>
              <div className='w-[3%] text-center'>Sr.</div>
              <div className='w-[22%] text-center'>Books</div>
              <div className='w-[30%] text-center'>User</div>
              <div className='w-[15%] text-center'>Price</div>
              <div className='w-[15%] text-center'>Status</div>
              <div className='w-none md:w-[10%] hidden md:block text-center'>User</div>
            </div>
          </div>
          <div className='md:hidden flex flex-col gap-4'>
            {AllOrders.map((items, i) => (
              <div key={i} className='bg-zinc-800 w-full rounded-lg p-4 hover:bg-zinc-900 hover:cursor-pointer flex flex-col gap-2'>
                <div className='flex justify-between items-center'>
                  <h1 className='text-xl font-semibold'></h1>
                  {role === "admin" ? (
                    <select
                      className={`text-sm font-semibold bg-zinc-700 text-white border-none p-1 rounded ${getStatusColor(selectedStatus[items._id] || items.status)}`}
                      value={selectedStatus[items._id] || items.status}
                      onChange={(e) => handleStatusChange(items._id, e.target.value)}
                    >
                      <option value="Order Placed">Order Placed</option>
                      <option value="Out For Delivery">Out For Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                  ) : (
                    <p className={`text-sm font-semibold ${getStatusColor(items.status)}`}>
                      {items.status}
                    </p>
                  )}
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
                  {items.user ? (
                    <p className='text-zinc-400 text-sm'>{items.user.username} ({items.user.email})</p>
                  ) : (
                    <span className="text-red-500">User Not Found</span>
                  )}
                </div>
                <div className='flex justify-between items-center'>
                  <p className='text-lg font-semibold'>₹ {items.book ? items.book.price : "N/A"}</p>
                  <button
                    className='text-sm text-zinc-400 hover:text-zinc-600'
                    onClick={() => handleClick(items.user?._id)}
                  >
                    <ImNewTab />
                  </button>

                </div>
              </div>
            ))}
          </div>

          <div className='hidden md:block'>
            {AllOrders.map((items, i) => (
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
                <div className='w-[30%] text-center'>
                  {items.user ? (
                    <h1>{items.user.username} ({items.user.email})</h1>
                  ) : (
                    <span className="text-red-500">User Not Found</span>
                  )}
                </div>
                <div className='w-[15%] text-center'>
                  {items.book ? `₹ ${items.book.price}` : "N/A"}
                </div>
                <div className='w-[15%] text-center font-semibold'>
                  {role === "admin" ? (
                    <select
                      className={`bg-zinc-700 text-white border-none p-1 rounded ${getStatusColor(selectedStatus[items._id] || items.status)}`}
                      value={selectedStatus[items._id] || items.status}
                      onChange={(e) => handleStatusChange(items._id, e.target.value)}
                    >
                      <option value="Order Placed">Order Placed</option>
                      <option value="Out For Delivery">Out For Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                  ) : (
                    <span className={getStatusColor(items.status)}>{items.status}</span>
                  )}
                </div>
                <button
                  className="w-none md:w-[10%] hidden md:flex justify-center text-center text-zinc-100 text-3xl hover:text-zinc-600"
                  onClick={() => handleClick(items.user?._id)}
                >
                  <ImNewTab />
                </button>

              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default AllOrders;