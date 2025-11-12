import { createReducer, createSlice } from "@reduxjs/toolkit";



const initialState = {
    cartItem : [],
}



export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setCartItem: (state, action) => {
            cartItem.push(action.payload)
        },
    }
    
})