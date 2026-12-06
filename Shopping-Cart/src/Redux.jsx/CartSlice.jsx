

import { createSlice } from '@reduxjs/toolkit'


const CartSlice = createSlice({
  name: "cart",

  initialState: {
    cartItem: [],
  },

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cartItem.find(
        (item) => item.id === action.payload.id
      );
       if(existingItem){
        //do nothing
       }
       else{
        state.cartItem.push({...action.payload,  id:action.payload.id, quantity:action.payload.quantity})
       }

    },

    removeFromCart: (state, action) => {
      //Keep everything except the product I want to remove.
      state.cartItem = state.cartItem.filter(
        (item) => item.id !== action.payload,
      );
    },
    updateQuantity: (state, action) => {
       const existing =  state.cartItem.find((item)=>
          item.id === action.payload.id ) 

          if(existing){
               existing.quantity = action.payload.quantity
              }
          
          else{
           //do nothing
          }
    }
  },
});


export const {addToCart,removeFromCart,updateQuantity} = CartSlice.actions;

export default CartSlice.reducer;

