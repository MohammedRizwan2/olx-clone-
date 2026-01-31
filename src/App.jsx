import { useState } from 'react'
import Auth from './pages/Auth'
import Home from './pages/Home'
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom'
import Navbar from './componets/Navbar'
import ProtectedRoute from './componets/ProtectedRoute'
import { AuthProvider } from './context/AuthContext';
import PostAd from './pages/PostAdd'
import ProductDetail from './pages/ProductDetail'
import MyAds from './pages/MyAdds'
import EditAd from './pages/EditAd'
import Footer from './componets/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AuthProvider> 
      <Router>
         <Navbar/>
      <Routes>
       
        <Route path='/' element={<Home/>}/>
        <Route path="/login" element={<Auth />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route 
            path="/post-ad" 
            element={
              <ProtectedRoute>
                <PostAd />
              </ProtectedRoute>
            } 
          />
          <Route path="/my-ads" element={<ProtectedRoute><MyAds /></ProtectedRoute>} />
          <Route path="/edit-ad/:id" element={<ProtectedRoute><EditAd /></ProtectedRoute>} />
      </Routes>
      <Footer/>
    </Router>
    </AuthProvider>
    
   
    </>
  )
}

export default App
