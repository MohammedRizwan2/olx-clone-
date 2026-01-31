import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const EditAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ 
    title: '', 
    price: '', 
    description: '', 
    category: 'Mobiles',
    location: '' 
  });
  
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // UI state for success modal

  useEffect(() => {
    const fetchAd = async () => {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setFormData(docSnap.data());
      }
    };
    fetchAd();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const docRef = doc(db, "products", id);
      await updateDoc(docRef, {
        ...formData,
        price: Number(formData.price),
        updatedAt: new Date().toISOString()
      });
      
      setLoading(false);
      setShowSuccess(true); // Trigger the UI success modal
      
      // Navigate after a short delay so user can see the success message
      setTimeout(() => navigate('/my-ads'), 2000);
    } catch (error) {
      console.error("Update failed:", error);
      setLoading(false);
      // You could add a small error toast here if needed
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f4f5] py-10 px-4 relative">
      
      {/* 1. LOADING OVERLAY (Replaces Alert) */}
      {loading && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-8 rounded-lg shadow-xl flex flex-col items-center">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-[#002f34] border-t-transparent mb-4"></div>
            <p className="font-bold text-[#002f34]">Saving changes...</p>
          </div>
        </div>
      )}

      {/* 2. SUCCESS MODAL (Replaces Alert) */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div className="bg-white p-10 rounded-lg shadow-2xl flex flex-col items-center animate-in zoom-in duration-300">
            <div className="text-5xl mb-4">✨</div>
            <p className="text-xl font-bold text-[#002f34]">Update Successful!</p>
            <p className="text-sm text-gray-500 mt-1">Returning to your listings...</p>
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h1 className="text-2xl font-bold text-[#002f34] uppercase tracking-tight">Edit Your Ad</h1>
        </div>

        <form onSubmit={handleUpdate} className="p-6 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Ad Title</label>
              <input 
                type="text" required
                value={formData.title} 
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded outline-none focus:border-[#002f34] transition-all" 
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded outline-none focus:border-[#002f34] bg-white cursor-pointer"
              >
                <option value="Mobiles">Mobiles</option>
                <option value="Cars">Cars</option>
                <option value="Electronics">Electronics</option>
                <option value="Property">Property</option>
                <option value="Home">Home</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Price (₹)</label>
              <input 
                type="number" required
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded outline-none focus:border-[#002f34]" 
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Description</label>
            <textarea 
              value={formData.description} required
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border-2 border-gray-200 rounded outline-none focus:border-[#002f34]" 
              rows="5"
            ></textarea>
          </div>

          {/* Location */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Location</label>
            <input 
              type="text" required
              value={formData.location} 
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full p-3 border-2 border-gray-200 rounded outline-none focus:border-[#002f34]" 
              placeholder="e.g. Mumbai, Maharashtra"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 border-t">
            <button 
              type="submit" 
              disabled={loading}
              className="flex-grow bg-[#002f34] text-white py-4 rounded font-bold border-2 border-[#002f34] hover:bg-white hover:text-[#002f34] transition-all disabled:bg-gray-300"
            >
              SAVE CHANGES
            </button>
            <button 
              type="button"
              onClick={() => navigate('/my-ads')}
              className="px-8 border-2 border-gray-300 rounded font-bold hover:bg-gray-100 transition-colors"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAd;