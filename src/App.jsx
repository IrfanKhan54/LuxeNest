// import { useState } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import AdminLogin from "./Components/Admin/AdminLogin";
// import UserLogin from "./Components/Users/UserLogin";

// import Products from "./Components/Pages/Products";
// import AddProduct from "./Components/Pages/AddProduct";

// import "./App.css";
// import Home from "./Components/Pages/Home";

// const LoginPage = () => {
//   const [bool, setBool] = useState(true);

//   return (
//     <div className="landing_page">
//       <div className="container">
//         <div id="togglebox">
//           <div className="toggle">
//             <button
//               onClick={() => setBool(!bool)}
//               className={bool ? "" : "right"}
//             >
//               {bool ? "Admin" : "User"}
//             </button>
//           </div>
//         </div>

//         <div className="loginbox">
//           <div className="login">
//             {bool ? <AdminLogin /> : <UserLogin />}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<LoginPage />} />
//       <Route path="/home" element={<Home />} />
//       <Route path="/products" element={<Products />} />

//       <Route path="*" element={<Navigate to="/" replace />} />
//       <Route path="/add-product" element={<AddProduct />} />
//     </Routes>
//   );
// }



import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import LandingPage from './Components/LandingPage.jsx';

import Admin from './Components/Admin/Admin.jsx';
import AdminLogin from './Components/Admin/AdminLogin.jsx';

import User from './Components/Users/User.jsx';
import UserLogin from './Components/Users/UserLogin.jsx';

import Products from './Components/Pages/Products.jsx';
import AddProduct from './Components/Pages/AddProduct.jsx';

import Cart from "./Components/Users/Cart.jsx";
import Checkout from "./Components/Users/Checkout.jsx";

import OrderSuccess from "./Components/Users/OrderSuccess.jsx";
import OrderDetails from "./Components/Users/OrderDetails.jsx";

import ViewMore from "./Components/Pages/ViewMore.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/add-product" element={<AddProduct />} />

        {/* User Routes */}
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user" element={<User />} />

        {/* User Products */}
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-details/:id" element={<OrderDetails />} />
        <Route path="/products/:id" element={<ViewMore />} />
        <Route path="/admin/products/:id" element={<ViewMore />} />

      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </BrowserRouter>
  );
}

export default App;
