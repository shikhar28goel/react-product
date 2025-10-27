import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchProduct = createAsyncThunk('products', async () => {
    const resp = await fetch(
        'https://dummyjson.com/products'
    );
    const jsonResp = await resp.json();
    return jsonResp.products;
})

const initialState = {
    items: [],
    status: undefined,
    error: null
}
const productSlice = createSlice({
    name: 'productSlice',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.items = action.payload; // ✅ use action.payload, not action.items
        });
    }

})

export default productSlice.reducer