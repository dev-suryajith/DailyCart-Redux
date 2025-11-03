import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'
import { faHeart, faShoppingCart, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { searchProduct } from '../redux/ProductSlice'

function Header({ insideHome }) {
  const userWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)
  const dispatch = useDispatch()
  return (
    <nav className="flex justify-between items-center px-8 py-7 bg-orange-500 text-white font-bold fixed w-full shadow-md z-50">
      <Link to="/" className="text-2xl flex items-center gap-2 hover:text-amber-300 transition-colors duration-300">
        <FontAwesomeIcon icon={faTruckFast} />
        <span>Daily Cart</span>
      </Link>
      <ul className="flex items-center gap-6">
        {insideHome && <li className='mx-5 p-3' ><input type="text" onChange={(e) => dispatch(searchProduct(e.target.value))} className='p-3 rounded border' placeholder='Search Products Here' /></li>}
        <li>
          <Link to="/wishlist" className="flex items-center gap-2 bg-amber-300 text-black px-4 py-2 rounded-full hover:bg-amber-400 transition-all duration-300"
          >
            <FontAwesomeIcon className="text-red-600" icon={faHeart} />
            <span>{userWishlist?.length}</span>
          </Link>
        </li>
        <li>
          <Link to="/cart" className="flex items-center gap-2 bg-amber-300 text-black px-4 py-2 rounded-full hover:bg-amber-400 transition-all duration-300" >
            <FontAwesomeIcon className="text-green-600" icon={faShoppingCart} />
            <span>{userCart?.length}</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Header
