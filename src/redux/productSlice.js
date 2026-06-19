import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      name: "Laptop"
    },
    {
      id: 2,
      name: "Mobile"
    }
  ]
};

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {

    addProduct: (state, action) => {
      state.products.push(action.payload);
    },

    updateProduct: (state, action) => {

      const index = state.products.findIndex(
        p => p.id === action.payload.id
      );

      if (index !== -1) {
        state.products[index] = action.payload;
      }

    }

  }
});

export const {
  addProduct,
  updateProduct
} = productSlice.actions;

export default productSlice.reducer;