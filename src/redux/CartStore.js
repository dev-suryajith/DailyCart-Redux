import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from './ProductSlice'
import wishlistSlice from './WishlistSlice'
import cartSlice from './CartSlice'

const CartStore = configureStore({
    reducer: {
        ProductReducer: ProductSlice,
        wishlistReducer: wishlistSlice,
        cartReducer: cartSlice
    }
})

export default CartStore