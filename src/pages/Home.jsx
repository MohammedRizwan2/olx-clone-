import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import ProductCard from '../componets/Productcard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Cars', 'Mobiles', 'Electronics', 'Property', 'Home'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      console.log("Fetching for category:", activeCategory); // Debug log
      
      try {
        const productsRef = collection(db, "products");
        let q;

        if (activeCategory === 'All') {
       
          q = query(productsRef, orderBy("createdAt", "desc"));
        } else {
         
          q = query(
            productsRef, 
            where("category", "==", activeCategory), 
            orderBy("createdAt", "desc")
          );
        }

        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        console.log("Products found:", data.length); 
        setProducts(data);
      } catch (error) {
       
        console.error("Firestore Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#f2f4f5]">
      {/* Category Bar */}
      <div className="bg-white shadow-sm sticky top-0 z-40 border-b overflow-x-auto">
        <div className="max-w-6xl mx-auto px-4 py-3 flex gap-8 text-sm font-bold text-[#002f34]">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`uppercase whitespace-nowrap pb-1 border-b-2 transition-all ${
                activeCategory === cat 
                ? "border-[#002f34] text-cyan-600 font-black" 
                : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-[#002f34] mb-6">
          {activeCategory === 'All' ? "Fresh recommendations" : `Items in ${activeCategory}`}
        </h2>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-72 bg-gray-200 animate-pulse rounded-md"></div>
            ))}
          </div>
        ) : (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                  <Link key={product.id} to={`/product/${product.id}`}>
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-20 text-center border-2 border-dashed border-gray-300">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-[#002f34]">No ads found in {activeCategory}</h3>
                <p className="text-gray-500 mt-2">Be the first one to post an ad in this category!</p>
                <Link to="/post-ad" className="mt-4 inline-block bg-[#002f34] text-white px-6 py-2 rounded font-bold hover:bg-white hover:text-[#002f34] border-2 border-[#002f34] transition-all">
                  Post an Ad
                </Link>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Home;