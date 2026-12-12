import React from 'react'
import { Link } from "react-router-dom";
import {useSelector} from "react-redux";
const Navbar = () => {
    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );
    return (

        <>
            <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark" >
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">HerryWijayaPortfolio</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">


                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle"  role="button" data-bs-toggle="dropdown"
                                   aria-expanded="false">
                                    Projects
                                </a>
                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/project01">Project 01 Pizza Menu</Link></li>
                                    <li><Link className="dropdown-item" to="/project02">Project 02 Stepper</Link></li>
                                    <li><Link className="dropdown-item" to="/project03">Project 03 Flazzcard</Link></li>
                                    <li><Link className="dropdown-item" to="/project04">Project 04 Inventory Management</Link></li>
                                    <li><Link className="dropdown-item" to="/project05">Project 05 Vending Machine</Link></li>
                                     {/*<li>*/}
                                    {/*    <hr className="dropdown-divider"/>*/}
                                    {/*</li>*/}
                                    {/*<li><a className="dropdown-item" href="#">Something else here</a></li>*/}
                                </ul>
                            </li>
                            {isAuthenticated ? (
                                <li className="nav-item">
    <span className="nav-link text-light">
        {user.email}
    </span>
                                </li>
                            ) : (
                                <li className="nav-item">
                                    <Link className="nav-link "  to="/login">
                                        Login
                                    </Link>
                                </li>
                            )}


                        </ul>

                    </div>
                </div>
            </nav>
        </>
    )
}
export default Navbar
