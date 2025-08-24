import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './index.css';
import HomePage from './lannding_page/home/HomePage';
import Signup from './lannding_page/signup/Signup';
import AboutPage from './lannding_page/about/AboutPage';
import ProductPage from './lannding_page/products/ProductPage';
import SupportPage from './lannding_page/support/SupportPage';
import PricingPage from './lannding_page/pricing/PricingPage';
import Navbar from './lannding_page/Navbar';
import Footer from './lannding_page/Footer';
import NotFound from './lannding_page/NotFound';
import Login from './lannding_page/login/Login';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/signup' element={<Signup/>}/>
    <Route path='/about' element={<AboutPage/>}/>
    <Route path='/products' element={<ProductPage/>}/>
    <Route path='/Support' element={<SupportPage/>}/>
    <Route path='/pricing' element={<PricingPage/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='*' element={<NotFound/>}/>
  </Routes>
  <Footer/>
  </BrowserRouter>
);

