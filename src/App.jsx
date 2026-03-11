
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import View from './pages/View'




function App() {

  return (
    <div className="d-flex flex-column min-vh-100">
     

     <div className='flex-grow-1'>
        <Routes>
  
          <Route path='/' element={<Home />} />
          <Route path='/Cart' element={<Cart />} />
          <Route path='/Whishlist' element={<Wishlist />} />
          <Route path='/View/:id' element={<View />} />
  
          {/* request an invalid url redirect to home */}
          <Route path='/*' element={<Navigate to={'/'} />} />
  
        </Routes>
     </div>



      <Footer />

    </div>
  )
}

export default App
