import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc, collection, query, where, limit, getDocs } from 'firebase/firestore';
import ProductCard from '../componets/Productcard';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductAndRelated = async () => {
      try {
        setLoading(true);
       
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const productData = docSnap.data();
          setProduct(productData);

        
          const q = query(
            collection(db, "products"),
            where("category", "==", productData.category),
            limit(5) 
          );
          const querySnapshot = await getDocs(q);
          const related = querySnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(item => item.id !== id); 
          
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductAndRelated();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#002f34]"></div>
    </div>
  );

  if (!product) return <div className="p-20 text-center font-bold">Product not found!</div>;

  return (
    <div className="min-h-screen bg-[#f2f4f5] py-6 px-4">
     
      <div className="max-w-6xl mx-auto mb-4 text-xs font-bold text-gray-500 uppercase tracking-widest flex gap-2">
        <Link to="/" className="hover:text-[#002f34]">Home</Link> / 
        <span className="text-[#002f34]">{product.category}</span> / 
        <span className="truncate max-w-[200px]">{product.title}</span>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-gray-300 rounded overflow-hidden">
            <div className="bg-black h-[500px] flex items-center justify-center">
              <img src={product.imageUrl} alt={product.title} className="max-h-full max-w-full object-contain" />
            </div>
            
            {/* Added Extra Metadata Bar below image */}
            <div className="p-4 flex justify-between items-center border-t text-sm font-semibold text-gray-600">
              <div className="flex gap-4">
                <span>Category: <span className="text-[#002f34]">{product.category}</span></span>
                <span>•</span>
                <span>Added: {new Date(product.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <button className="text-xl">❤️</button>
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-300 rounded shadow-sm">
            <h3 className="text-xl font-bold text-[#002f34] mb-4 uppercase text-sm border-b pb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4">
          <div className="bg-white p-6 border border-gray-300 rounded shadow-sm">
            <h1 className="text-4xl font-bold text-[#002f34]">₹ {product.price.toLocaleString('en-IN')}</h1>
            <p className="text-gray-500 text-lg mt-2 font-medium">{product.title}</p>
            <div className="mt-6 pt-4 border-t flex items-center gap-2 text-gray-500 text-sm italic">
               📍 {product.location}
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-300 rounded shadow-sm">
            <h3 className="font-bold text-[#002f34] mb-4 uppercase text-xs tracking-widest">Seller Information</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center text-2xl border">👤</div>
              <div>
                <p className="font-bold text-lg text-[#002f34] leading-none">{product.ownerName}</p>
                <p className="text-xs text-gray-400 mt-1 uppercase font-bold">Member since 2026</p>
              </div>
            </div>
            <button className="w-full bg-[#002f34] text-white py-3 rounded font-bold border-2 border-[#002f34] hover:bg-white hover:text-[#002f34] transition-all mb-3">
              Chat with seller
            </button>
            <button className="w-full border-2 border-[#002f34] text-[#002f34] py-3 rounded font-bold hover:bg-gray-50 transition-all">
              Show phone number
            </button>
          </div>
        </div>
      </div>

      {/* 2. SIMILAR PRODUCTS SECTION */}
      <div className="max-w-6xl mx-auto mt-12 mb-20">
        <h2 className="text-2xl font-bold text-[#002f34] mb-6">Similar ads in {product.category}</h2>
        {relatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} onClick={() => window.scrollTo(0,0)}>
                <ProductCard product={item} />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No similar products found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;