import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishList } from '../redux/WishlistSlice'
import { addToCart } from '../redux/CartSlice'

function View() {
  const [product, setProduct] = useState({})
  const { id } = useParams()
  // console.log(id)

  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.wishlistReducer)
  console.log(userWishlist);
  

  const handleWishlist = () => {
    const existingProduct = userWishlist?.find(item => item.id == product.id)
    if (existingProduct) {
      alert("Product already exist. Add another!")
    } else {
      dispatch(addToWishList(product))
    }
  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem('allProducts'))
    setProduct(allProducts.find(item => item.id == id))
    // console.log(product)
  }, [])

  return (
    <>
      <Header />
      <div className="px-8 pt-36 pb-10-50 min-h-screen">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 p-6 rounded-2xl ">
          {/* Left Side - Image & Actions */}
          <div className="flex-1 flex flex-col items-center">
            <img
              src={product.thumbnail}
              alt="Camera"
              className="w-full max-w-sm rounded-xl shadow-md object-cover"
            />
            <div className="flex justify-center gap-4 mt-6 w-full">
              <button onClick={handleWishlist} className="bg-red-500 text-white px-4 py-2 text-lg rounded-xl hover:bg-red-600 transition-all duration-300 w-[30%]">
                Add to Wishlist
              </button>
              <button onClick={()=>dispatch(addToCart(product))} className="bg-green-500 text-white px-4 py-2 text-lg rounded-xl hover:bg-green-600 transition-all duration-300 w-[30%]">
                Add to Cart
              </button>
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="flex-1 space-y-4">
            <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>
            <h2 className="text-2xl font-semibold text-green-600">$ {product.price}</h2>

            <div className="text-lg space-y-2">
              <p>
                <span className="font-semibold text-gray-700">Brand:</span> {product.brand}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Category:</span> {product.category}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Client Reviews */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Client Reviews</h3>
              {product.reviews?.length > 0 ?
                product.reviews.map((x, index) => (
                  <div key={index} className=" p-3 rounded-lg bg-gray-50 shadow-lg mb-3">
                    <p className="font-semibold text-gray-800">{x.reviewerName}</p>
                    <p className="text-gray-600 mb-1">{x.comment}</p>
                    <div className="flex">
                      <span className="mr-2 font-medium flex items-center">Rating:</span>
                      {x.rating} <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />

                    </div>
                  </div>
                ))
                : "NO REVIEWS"}

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View
