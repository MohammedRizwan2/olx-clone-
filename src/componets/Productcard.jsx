import React from 'react';

const ProductCard = ({ product }) => {
  // Format the date to look clean (e.g., "Jan 30")
  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white border border-gray-300 rounded overflow-hidden hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col relative">
      
     
      <div className="w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
        />
      </div>

     
      <button className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow-sm hover:text-red-500 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>

    
      <div className="p-3 flex flex-col flex-grow border-l-4 border-l-transparent hover:border-l-yellow-400 transition-all">
        <h3 className="text-xl font-bold text-[#002f34]">
          ₹ {Number(product.price).toLocaleString('en-IN')}
        </h3>
        
        <p className="text-gray-600 text-sm mt-1 line-clamp-1">
          {product.title}
        </p>

        <p className="text-xs text-gray-500 mt-1 uppercase font-medium tracking-wide">
          {product.category}
        </p>

     
        <div className="mt-auto pt-3 flex justify-between text-[10px] text-gray-400 uppercase font-semibold">
          <span className="truncate max-w-[100px]">
            {product.location || "India"}
          </span>
          <span>
            {formatDate(product.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;