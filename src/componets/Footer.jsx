import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-20">
     
      <div className="bg-[#ebeeef] py-8 px-4 border-b border-gray-300">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-[#002f34] text-sm uppercase mb-4">Popular Categories</h4>
            <ul className="text-xs text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">Cars</li>
              <li className="hover:text-black cursor-pointer">Flats for rent</li>
              <li className="hover:text-black cursor-pointer">Mobiles</li>
              <li className="hover:text-black cursor-pointer">Jobs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#002f34] text-sm uppercase mb-4">Trending Searches</h4>
            <ul className="text-xs text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">Bikes</li>
              <li className="hover:text-black cursor-pointer">Watches</li>
              <li className="hover:text-black cursor-pointer">Books</li>
              <li className="hover:text-black cursor-pointer">Dogs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#002f34] text-sm uppercase mb-4">About Us</h4>
            <ul className="text-xs text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">About OLX Group</li>
              <li className="hover:text-black cursor-pointer">OLX Blog</li>
              <li className="hover:text-black cursor-pointer">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#002f34] text-sm uppercase mb-4">Follow Us</h4>
            <div className="flex gap-4 text-xl text-gray-600">
              <span className="cursor-pointer">📘</span>
              <span className="cursor-pointer">📸</span>
              <span className="cursor-pointer">🐦</span>
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-[#002f34] py-4 px-4 text-white text-xs">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <p className="font-bold">Other Countries <span className="font-normal ml-2">Pakistan - South Africa - Indonesia</span></p>
          <p>Free Classifieds in India. © 2006-2026 OLX</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;