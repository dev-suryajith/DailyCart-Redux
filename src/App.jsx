import './index.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Page404 from './pages/Page404'
import View from './pages/View'
import Header from './components/Header'  
import Footer from './components/Footer'
function App() {

  return (
    <>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/:id/view-product" element={<View />} />
        <Route path="/*" element={<Page404 />} />
      </Routes>
      <Footer/>
      
    </>
  )
}

export default App
