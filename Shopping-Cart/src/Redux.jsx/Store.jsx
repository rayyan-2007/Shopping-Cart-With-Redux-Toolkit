
import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "../Redux.jsx/CartSlice";
//cart → Store reducer key
// cartItem → Initial state property
//Redux maintains a centralized store that can be accessed by different components.

const Store = configureStore({
  reducer: {
    cart: CartReducer,
  },
});

export default Store;