import React, { useState, useRef } from 'react';
import { auth, db } from '../firebase/config';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const Auth = () => {

  const [isSignIn, setIsSignIn] = useState(true); 
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    const name = nameRef.current?.value; // Only exists during Signup

    try {
      if (isSignIn) {
        
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        
        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          name: name,
          email: email,
          joinedAt: new Date().toISOString(),
        });
      }
      navigate("/");
    } catch (err) {
      setError(err.message.replace("Firebase:", "").replace("auth/", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f4f5] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md border border-gray-300">
        
        <div className="flex justify-center mb-6">
          <h1 className="text-4xl font-black text-[#002f34] tracking-tight">OLX</h1>
        </div>

     
        <h2 className="text-xl font-bold text-[#002f34] mb-6">
          {isSignIn ? "Login to your account" : "Create your account"}
        </h2>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 mb-4 text-sm border-l-4 border-red-500 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
       
          {!isSignIn && (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
              <input
                ref={nameRef}
                type="text"
                placeholder="e.g. Rahul Kumar"
                required
                className="w-full p-3 border-2 border-[#002f34] rounded outline-none transition"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
            <input
              ref={emailRef}
              type="email"
              placeholder="name@example.com"
              required
              className="w-full p-3 border-2 border-[#002f34] rounded outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
            <input
              ref={passwordRef}
              type="password"
              placeholder="Min 6 characters"
              required
              className="w-full p-3 border-2 border-[#002f34] rounded outline-none transition"
            />
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="w-full bg-[#002f34] text-white p-3 rounded font-bold hover:bg-white hover:text-[#002f34] border-2 border-[#002f34] transition-all disabled:bg-gray-400"
          >
            {loading ? "Processing..." : isSignIn ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="mt-8 text-center pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            {isSignIn ? "New to OLX?" : "Already have an account?"}{" "}
            {/* 4. The Toggle Button */}
            <button 
              onClick={() => setIsSignIn(!isSignIn)} 
              className="text-[#002f34] font-bold hover:underline"
            >
              {isSignIn ? "Create an account" : "Login here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;