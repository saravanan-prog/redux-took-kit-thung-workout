import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

 const initialState = {
    loginApiToken:null,
    loading:false,
    erros:[]
 }

 export const loginApi = createAsyncThunk('',async () =>{``
    let payload = {
        "email": "eve.holt@reqres.in",
        "password": "cityslicka"
    }
    const response = await axios.post('https://reqres.in/api/log',payload)
    return response?.data
 })

 export const AboutSlice = createSlice({
     name :'aboutpage',
     initialState,
     extraReducers:(builder)=>{
        builder.addCase(loginApi.fulfilled,(state,action)=>{
            state.loginApiToken = action.payload
        })
        builder.addCase(loginApi.rejected,(state,action)=>{
    
            state.loading = true
        })
        builder.addCase(loginApi.pending,(state,action)=>{
           
            state.loading = true
        })
       
     }
})

export default AboutSlice.reducer