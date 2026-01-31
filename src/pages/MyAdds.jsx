import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyAds = () => {
  const { user } = useAuth();
  const [myProducts, setMyProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // UI States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedAdId, setSelectedAdId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const fetchMyAds = async () => {
    try {
      const q = query(collection(db, "products"), where("ownerId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMyProducts(data);
    } catch (error) {
      console.error("Error fetching my ads:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchMyAds();
  }, [user]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const confirmDelete = (id) => {
    setSelectedAdId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    setShowDeleteModal(false);
    try {
      await deleteDoc(doc(db, "products", selectedAdId));
      setMyProducts(myProducts.filter(item => item.id !== selectedAdId));
      showToast("Ad removed successfully!");
    } catch (error) {
      showToast("Failed to delete ad", "error");
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-[#002f34] border-t-transparent"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f2f4f5] py-10 px-4 relative">
      
      {/* TOAST NOTIFICATION */}
      {toast.show && (
        <div className={`fixed top-5 right-5 z-[100] px-6 py-3 rounded shadow-2xl text-white font-bold animate-in slide-in-from-right duration-300 ${
          toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'
        }`}>
          {toast.type === 'error' ? '⚠️ ' : '✅ '} {toast.message}
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-[90] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-8 max-w-sm w-full shadow-2xl animate-in zoom-in duration-200">
            <h2 className="text-xl font-bold text-[#002f34] mb-2">Delete Ad?</h2>
            <p className="text-gray-500 mb-6 text-sm">This action cannot be undone. Are you sure you want to remove this listing?</p>
            <div className="flex gap-3">
              <button 
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white py-2 rounded font-bold hover:bg-red-700 transition"
              >
                Delete
              </button>
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 border-2 border-gray-300 py-2 rounded font-bold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-[#002f34] uppercase tracking-tighter">Manage Your Ads</h1>
          <Link to="/post-ad" className="bg-[#002f34] text-white px-4 py-2 rounded font-bold text-sm">+ Post New Ad</Link>
        </div>
        
        {myProducts.length === 0 ? (
          <div className="bg-white p-16 text-center border-2 border-dashed border-gray-300 rounded-lg">
            <div className="text-5xl mb-4">📢</div>
            <p className="text-gray-500 font-medium mb-4">You haven't posted any ads yet.</p>
            <Link to="/post-ad" className="bg-cyan-600 text-white px-6 py-2 rounded-full font-bold shadow-lg">
              Start Selling
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {myProducts.map((ad) => (
              <div key={ad.id} className="bg-white p-4 flex flex-col sm:flex-row items-center gap-4 border border-gray-200 rounded-md hover:shadow-md transition-shadow">
                <img src={ad.imageUrl} alt={ad.title} className="w-full sm:w-32 h-24 object-cover rounded-md border" />
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="font-bold text-xl text-[#002f34]">₹ {Number(ad.price).toLocaleString('en-IN')}</h3>
                  <p className="text-gray-600 text-sm font-medium line-clamp-1">{ad.title}</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold mt-1 tracking-widest">{ad.category}</p>
                </div>

                <div className="flex w-full sm:w-auto gap-2 border-t sm:border-t-0 pt-4 sm:pt-0">
                  <Link 
                    to={`/edit-ad/${ad.id}`} 
                    className="flex-1 sm:px-6 py-2 border-2 border-[#002f34] text-[#002f34] font-bold rounded hover:bg-gray-50 text-center transition"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => confirmDelete(ad.id)}
                    className="flex-1 sm:px-6 py-2 bg-red-50 text-red-600 border-2 border-red-100 font-bold rounded hover:bg-red-600 hover:text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAds;