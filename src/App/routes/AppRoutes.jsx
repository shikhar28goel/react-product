import { Routes, Route, Navigate } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Header from "../pages/Header";
import PageNotFound from "../pages/PageNotFound";
import College from "../pages/College";
import Student from "../pages/Student";
import Department from "../pages/Department";
import StudentDetail from "../pages/StudentDetail";
import User from "../pages/User";
import UserDetail from "../pages/UserDetail";
import Profile from "../pages/Profile";
import Product from "../pages/Product";
import CartList from "../pages/CartList";
import Portfolio from "../pages/Portfolio";
import ProductLogin from "../pages/ProductLogin";
import ProductSignin from "../pages/ProductSignin";

export default function AppRoutes() {
  return (
    <>
      {/* <Header /> */}
      <Routes>
        <Route element={<Header />}>
          <Route path="/about" element={<About />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user" element={<User />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/userdetail/:id" element={<UserDetail />} />
        </Route>

        {/* <Route path="/*" element={<PageNotFound />} /> */}

        <Route path="/college" element={<College />}>
          <Route index element={<Student />} />
          <Route path="department" elementPortfolio={<Department />} />
          <Route path="studentdetail" element={<StudentDetail />} />
        </Route>
        
        <Route path="/product" element={<Product />} />
        <Route path="/cartlist" element={<CartList />} />
        <Route path="/portfolio" element={<Portfolio/>}/>
        <Route path="/productlogin" element={<ProductLogin/>}/>
        <Route path="/productsiginin" element={<ProductSignin/>}/>
        
      </Routes>
    </>
  );
}
