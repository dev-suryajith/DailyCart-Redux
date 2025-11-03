import { faL } from "@fortawesome/free-solid-svg-icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { act } from "react";

export const fetchAllProducts = createAsyncThunk('products/fetchAllProducts', async () => {
    const result = await axios.get('https://dummyjson.com/products')
    // console.log(result.data.products)
    sessionStorage.setItem("allProducts", JSON.stringify(result.data.products))
    return result.data.products
})

const ProductSlice = createSlice({
    name: "products",
    initialState: {
        allProducts: [],
        dummyStore: [],
        loading: false,
        error: ""
    },
    reducers: {
        searchProduct: (state, action) => {
            state.allProducts = state.dummyStore?.filter(product => product?.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchAllProducts.pending, (state, action) => {
            state.loading = true
            state.allProducts = []
            state.dummyStore = []
            state.error = ""
        }),
            builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.loading = false
                state.allProducts = action.payload
                state.dummyStore = action.payload                
                state.error = ""
            }),
            builder.addCase(fetchAllProducts.rejected, (state, action) => {
                state.loading = false
                state.allProducts = []
                state.dummyStore = []
                state.error = "API CALL FAILED"
            })
    }
})

export const { searchProduct } = ProductSlice.actions;
export default ProductSlice.reducer