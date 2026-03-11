import { configureStore } from "@reduxjs/toolkit";
import productSlice from './slice/productSlice'
import whishlistSlice from './slice/whishlistSlice';
import cartSlice from './slice/cartSlice';

const productStore = configureStore({
    reducer: {
        productReducer: productSlice,
        wishlistReducer: whishlistSlice,
        cartReducer:cartSlice   

    }
})

export default productStore;