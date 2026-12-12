

import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import User from "./User";
import Products from "./Products";
import Cart from "./Cart";
import Checkout from "./Checkout";
import OrderSuccess from "./OrderSuccess";
import OrderDetails from "./OrderDetails";

export const UserPortal = () => {
  return (
    <Navbar>
      <Routes>
        <Route path="/user" element={<User />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-details/:id" element={<OrderDetails />} />
      </Routes>
    </Navbar>
  );
};
