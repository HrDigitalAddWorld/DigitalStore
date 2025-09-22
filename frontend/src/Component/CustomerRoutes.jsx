import React from "react";
import { Route, Routes } from "react-router-dom";

import Cart from "./Customer/Cart";
import CheckoutSection from "./Customer/CheckoutSection";





const CustomerRoutes = () => {
  return (
    <Routes>
     
      <Route path="/cart" element={<Cart/>}/>
   
      <Route path="/checkout" element={<CheckoutSection/>}/>
     
    </Routes>
    
  );
};


export default CustomerRoutes;