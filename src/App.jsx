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
            <Route path="/login" element={<Login />} />
        </Routes>
            </div>
        </>
    )
}
export default App
