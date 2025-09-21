import { configureStore } from "@reduxjs/toolkit";
import homepageReducer from './pages/home/homepageSlice'
import aboutReducer from './pages/about/AboutSlice'


export const appStore =  configureStore({
     reducer:{
          'home' : homepageReducer,
          'about':  aboutReducer
     }
})