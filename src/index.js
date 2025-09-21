import axios from 'axios';
import { Formik } from 'formik';
import React, { createContext, useContext, useEffect, useReducer, useRef, useState,StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { useForm } from 'react-hook-form';
import LoginBasePage from './pages/LoginPage/LoginBasePage';
import * as Yup from 'yup'
import Counter from './pages/Counter/Counter';
import Homepage from './pages/home/HomePage';
import AboutPage from './pages/about/AboutPage';
import { BrowserRouter, Routes,Route, Link, Outlet, Navigate } from 'react-router-dom';
import HeaderComponent from './core/HeaderComponent';
import ProductList from './pages/product-List/ProductList';
import ProductListMainPage from './pages/product-List/ProductListMainpage';
import TestPage from './pages/testPage/TestPage';
import Dashboard from './pages/Dashboard/DashboardPage';
import { Provider } from 'react-redux';
import {appStore} from './store'


function ProtectionRoute( {children} ){
    
    const isAuth = localStorage.getItem('token') ? true : false

    console.log("token=====>",localStorage.getItem('token'))

    if(!isAuth){
        return <Navigate to ="/login" />
    }
    else{
      return children
    }

   
}
function IndexPage(){


  return <div>
    <BrowserRouter>
   
      <Routes>
        
      <Route path="/" element={<HeaderComponent />}>

          <Route index element = {<Homepage/>} />
          <Route path="home" element = {<Homepage/>} />
          <Route path="test" element = {<TestPage/>} />
          <Route path="login" element = {<LoginBasePage/>} />


          <Route path="dashboard" element = {
            <ProtectionRoute>
                 <Dashboard/>
            </ProtectionRoute>
           
            
            } />


      
          <Route path="about" element = {<AboutPage/>} />
          <Route path="productList" element = {<ProductListMainPage/>} />
          <Route path="productList/:id" element = {<ProductListMainPage/>} />
          <Route path="productList/:id/:name" element = {<ProductListMainPage/>} />


          <Route path="*" element = {<h1>404 Not found </h1>} />

      </Route>

      </Routes>
    </BrowserRouter>
       

  </div>
}



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <StrictMode>

    <Provider store={appStore}>
        <IndexPage/>
    </Provider>

  </StrictMode>
);


