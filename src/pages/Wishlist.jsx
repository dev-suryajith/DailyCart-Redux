import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Header from '../components/Header'
import { faCartPlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishListItem } from '../redux/WishlistSlice'
import { addToCart } from '../redux/CartSlice'

function Wishlist() {
    const userWishlist = useSelector(state => state.wishlistReducer)
    const dispatch = useDispatch()
    const handleCart=(product)=>{
        dispatch(addToCart(product))
        dispatch(removeWishListItem(product?.id))
    }
    return (
        <>
            <Header />
            <div className='pt-36'>
                <h1 className='text-center text-4xl font-bold'>My Wishlist</h1>
                <div className="grid grid-cols-4 gap-4">
                    {
                        userWishlist?.length > 0
                            ?
                            userWishlist.map((product) => (
                                <div className='rounded p-2 shadow'>
                                    {/* image */}
                                    <img height={'200px'} src={product?.thumbnail} alt="product-image" />
                                    {/* title */}
                                    <h3 className='text-center font-bold text-xl'>{product?.title}</h3>
                                    {/* btns */}
                                    <div className='flex justify-evenly text-2xl my-2'>
                                        <button onClick={()=>dispatch(removeWishListItem(product?.id))} className='text-red-500'><FontAwesomeIcon icon={faHeartCircleXmark} /></button>
                                        <button onClick={()=>handleCart(product)} className='text-green-500'><FontAwesomeIcon icon={faCartPlus} /></button>
                                    </div>
                                </div>
                            ))
                            :
                            <h1 className='text-4xl font-bold w-[500px]'>Your Whishlist is Empty!</h1>
                    }
                </div>
            </div>
        </>
    )
}

export default Wishlist