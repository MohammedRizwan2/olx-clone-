import React, { useState } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { serverTimestamp } from 'firebase/firestore';

import { useNavigate } from 'react-router-dom';

const PostAd = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Mobiles', 
    price: '',
    description: '',
    location: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePostAd = async (e) => {
    e.preventDefault();
    if (!image) return;
    setLoading(true);

    try {
      const data = new FormData();
      data.append('file', image);
      data.append('upload_preset', 'olx-clone'); 
      data.append('cloud_name', 'dggfwo1oh');       

      const response = await fetch('https://api.cloudinary.com/v1_1/dggfwo1oh/image/upload', {
        method: 'POST',
        body: data,
      });
      const file = await response.json();
      const imageUrl = file.secure_url;

      await addDoc(collection(db, "products"), {
        ...formData,
        price: Number(formData.price),
        imageUrl,
        ownerId: user.uid,
        ownerName: user.displayName,
        createdAt: serverTimestamp()

      });

      setLoading(false);
      setShowSuccess(true);
      
      setTimeout(() => navigate('/'), 2000);
      
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f4f5] py-10 px-4 relative">
      
      {/* LOADING OVERLAY */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-8 rounded-lg flex flex-col items-center shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#002f34] border-t-transparent mb-4"></div>
            <p className="font-bold text-[#002f34]">Uploading your ad...</p>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center">
          <div className="bg-white p-10 rounded-lg flex flex-col items-center shadow-2xl animate-bounce">
            <span className="text-6xl mb-4">✅</span>
            <p className="text-2xl font-bold text-[#002f34]">Published Successfully!</p>
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto bg-white border border-gray-300 rounded shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#002f34] uppercase tracking-tight">Post Your Ad</h1>
        </div>

        <form onSubmit={handlePostAd} className="p-6 space-y-8">
          
          <section>
            <h3 className="text-sm font-bold text-[#002f34] mb-4 uppercase tracking-widest">Include some details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Ad Title</label>
                <input 
                  type="text" name="title" required
                  onChange={handleInputChange}
                  className="w-full p-3 border-2 border-[#002f34]/20 rounded outline-none focus:border-[#002f34] transition-all"
                  placeholder="e.g. iPhone 13 Pro Max"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Description</label>
                <textarea 
                  name="description" rows="4" required
                  onChange={handleInputChange}
                  className="w-full p-3 border-2 border-[#002f34]/20 rounded outline-none focus:border-[#002f34] transition-all"
                  placeholder="Include condition, features and reason for selling"
                ></textarea>
              </div>
            </div>
          </section>

          <hr />

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-[#002f34] mb-4 uppercase tracking-widest">Set a Price</h3>
              <div className="relative">
                <span className="absolute left-3 top-3 font-bold text-gray-400">₹</span>
                <input 
                  type="number" name="price" required
                  onChange={handleInputChange}
                  className="w-full p-3 pl-8 border-2 border-[#002f34]/20 rounded outline-none focus:border-[#002f34] transition-all"
                />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#002f34] mb-4 uppercase tracking-widest">Category</h3>
              <select 
                name="category" 
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-[#002f34] rounded outline-none cursor-pointer bg-white"
              >
                <option value="Mobiles">Mobiles</option>
                <option value="Cars">Cars</option>
                <option value="Electronics">Electronics</option>
                <option value="Home">Home</option> {/* Removed "& Garden" to match Home Page filters */}
              </select>
            </div>
          </section>

          <hr />

          <section>
            <h3 className="text-sm font-bold text-[#002f34] mb-4 uppercase tracking-widest">Upload Photo</h3>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-[#002f34] border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                {image ? (
                   <div className="flex flex-col items-center">
                      <span className="text-green-600 font-bold">Image Selected</span>
                      <p className="text-xs text-gray-500">{image.name}</p>
                   </div>
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <span className="text-4xl mb-2">📸</span>
                    <p className="text-sm text-gray-500 font-bold uppercase">Tap to add photo</p>
                  </div>
                )}
                <input type="file" className="hidden" onChange={(e) => setImage(e.target.files[0])} />
              </label>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-[#002f34] mb-4 uppercase tracking-widest">Confirm Location</h3>
            <input 
              type="text" name="location" required
              onChange={handleInputChange}
              className="w-full p-3 border-2 border-[#002f34]/20 rounded outline-none focus:border-[#002f34]"
              placeholder="e.g. Kerala, Kochi"
            />
          </section>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full md:w-56 bg-[#002f34] text-white py-4 rounded font-bold border-2 border-[#002f34] hover:bg-white hover:text-[#002f34] transition-all disabled:bg-gray-300 disabled:border-gray-300 active:scale-95"
          >
            POST NOW
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostAd;