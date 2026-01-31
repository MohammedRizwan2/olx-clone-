import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase/config';

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 shadow-sm">
   
      <nav className="bg-[#f2f4f5] px-4 py-2 flex items-center justify-between gap-4">
       
        <Link to="/" className="text-[#002f34] font-black text-3xl tracking-tighter">OLX</Link>

        <div className="hidden lg:flex items-center bg-white border-2 border-[#002f34] rounded px-2 w-72 h-12">
          <span className="text-xl">📍</span>
          <input type="text" placeholder="India" className="w-full p-2 outline-none text-sm" />
          <span className="cursor-pointer">▼</span>
        </div>

       
        <div className="hidden md:flex flex-grow items-center bg-white border-2 border-[#002f34] rounded h-12">
          <input 
            type="text" 
            placeholder="Find Cars, Mobile Phones and more..." 
            className="w-full px-4 outline-none"
          />
          <button className="bg-[#002f34] text-white h-full px-4 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>
        </div>

      
        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/my-ads" className="font-bold text-[#002f34] hover:underline">My Ads</Link>
              <button onClick={() => auth.signOut()} className="font-bold border-b-2 border-transparent hover:border-[#002f34]">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="font-bold text-[#002f34] border-b-2 border-[#002f34] py-1">Login</Link>
          )}

        
          <Link 
            to="/post-ad" 
            className="hidden sm:flex items-center gap-1 bg-white border-4 border-t-[#23e5db] border-l-[#ffce32] border-r-[#3a77ff] border-b-[#23e5db] px-5 py-1 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-xl">+</span> SELL
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;