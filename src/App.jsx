import React from 'react'
import { Routes, Route } from "react-router-dom";
import Project01Page from "./Projects/Project01/Project01Page.jsx";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Project02Page from "./Projects/Project02/Project02Page.jsx";

const App = () => {
    return (
        <>
            <Navbar />
            <div className="mt-5 container">

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project01" element={<Project01Page />} />
            <Route path="/project02" element={<Project02Page />} />
        </Routes>
            </div>
        </>
    )
}
export default App
