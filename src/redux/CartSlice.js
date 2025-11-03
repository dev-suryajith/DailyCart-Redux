import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        //addtocart
        addToCart: (state, action) => {
            const existingProduct = state?.find(item => item.id == action.payload.id)
            if (existingProduct) {
                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
                const remainingProducts = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProducts, existingProduct]
            } else {
                state.push({ ...action.payload, quantity: 1, totalPrice: action.payload.price })
            }
        },
        //incrementQnty
        addQuantity: (state, action) => {
            const existingProduct = state?.find(item => item.id == action.payload.id)
            if (existingProduct) {
                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
                const remainingProducts = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProducts, existingProduct]
            }
        },
        //decremnetQntity
        subQuantity: (state, action) => {
            const existingProduct = state?.find(item => item.id == action.payload.id)
            if (existingProduct && existingProduct.quantity > 1) {
                existingProduct.quantity--
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
                const remainingProducts = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProducts, existingProduct]
            }
        },
        //emptyCart
        emptyCart: (state) => {
            return state = []
        },

        //removeItem
        removeItem: (state, action) => {
            return state.filter(item => item.id != action.payload)
        }
    }
})

export const { addToCart, addQuantity, subQuantity, emptyCart, removeItem } = cartSlice.actions
export default cartSlice.reducer