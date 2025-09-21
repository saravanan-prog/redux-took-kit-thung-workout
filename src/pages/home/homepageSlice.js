import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {

    userEntities : [],
    loading: false,
    productEntities:[]
    

}

export const getUsers  = createAsyncThunk('get/users', async (pageNumber,thunkAPI)=>{
    const response = await axios.get(`https://reqres.in/api/users?page=${pageNumber}`)
    return response?.data
})

export const getProduct = createAsyncThunk('get/product',async () => {
  
    const response = await axios.get(`https://dummyjson.com/products`)
    return response?.data
})




export const homepageSlice = createSlice( {

        name:'homepage',
        initialState,
        reducers : {},
        extraReducers: (builder) => {
            //get user -> rejected fullfilled pending
            builder.addCase(getUsers.fulfilled, (state, action) => {
              state.userEntities.push(action.payload)
            })

            builder.addCase(getProduct.fulfilled,(state,action) => {
               
                state.productEntities.push(action.payload)
            })
        },

})


export default homepageSlice.reducer

