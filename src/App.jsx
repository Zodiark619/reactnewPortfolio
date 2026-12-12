import React from 'react'
import { Routes, Route } from "react-router-dom";
import Project01Page from "./Projects/Project01/Project01Page.jsx";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Project02Page from "./Projects/Project02/Project02Page.jsx";
import Project03Page from "./Projects/Project03/Project03Page.jsx";
import Login from "./globalProject/Login.jsx";
import Project04Page from "./Projects/Project04/Project04Page.jsx";
import ProductDetail from "./Projects/Project04/ProductDetail.jsx";
import Product05Page from "./Projects/Project05/Project05Page.jsx";
import PaymentPage from "./Projects/Project05/PaymentPage.jsx";
import PaymentSuccessPage from "./Projects/Project05/PaymentSuccessPage.jsx";

const App = () => {
    return (
        <>
            <Navbar />
            <div className="mt-5 container">

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project01" element={<Project01Page />} />
            <Route path="/project02" element={<Project02Page />} />
            <Route path="/project03" element={<Project03Page />} />
            <Route path="/project04" element={<Project04Page />} />
            <Route path="/project04/:id" element={<ProductDetail />} />
            <Route path="/project05" element={<Product05Page />} />
            <Route path="/login" element={<Login />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/payment/success/:orderId" element={<PaymentSuccessPage />} />
        </Routes>
            </div>
        </>
    )
}
export default App
