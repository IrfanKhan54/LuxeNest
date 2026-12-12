
import { Route } from "react-router-dom";
import Home from "./Home";
import AddProduct from "./AddProduct";
import Products from "./Products";
import Viewmore from "./Viewmore";

const AdminPortal = () => {
  return (
    <>
     
      <Route element={<AddProduct />} path="/addproduct" />
       <Route element={<Products />} path="/product" />
        <Route element={<Home />} path="/home" />
         <Route element={<Viewmore />} path="/viewmore" />
    </>
  )
}

export default AdminPortal