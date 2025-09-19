import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = ({ data }) => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const role = useSelector((state) => state.auth.role);
  return (
    <div className='bg-zinc-800 p-4 rounded flex flex-col h-full overflow-hidden justify-between'>
      <div className='flex flex-col items-center'>
        <img src={data.avatar} alt="User" className='h-[12vh] rounded'/>
        <p className='mt-3 text-xl text-zinc-100 font-semibold'>{data.username}</p>
        <p className='mt-1 text-normal text-zinc-300'>{data.email}</p>
        <div className='w-full mt-4 h-[1px] bg-zinc-500'></div>
      </div>
      {role === "user" && (
        <div className='w-full flex flex-col items-center justify-center flex-grow'>
        <Link to="/profile" className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300'>
          Favourites
        </Link>
        <Link to="/profile/orderHistory" className='text-zinc-100 font-semibold w-full py-2 mt-4 text-center hover:bg-zinc-900 rounded transition-all duration-300'>
          Order History
        </Link>
        <Link to="/profile/settings" className='text-zinc-100 font-semibold w-full py-2 mt-4 text-center hover:bg-zinc-900 rounded transition-all duration-300'>
          Settings
        </Link>
      </div>
      )}
      {role === "admin" && (
        <div className='w-full flex flex-col items-center justify-center flex-grow'>
        <Link to="/profile" className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300'>
          All Orders
        </Link>
        <Link to="/profile/add-book" className='text-zinc-100 font-semibold w-full py-2 mt-4 text-center hover:bg-zinc-900 rounded transition-all duration-300'>
          Add Book
        </Link>
      </div>
      )}
    </div>
  );
};

export default Sidebar;
