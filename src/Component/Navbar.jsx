import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import "./Nav.css"

const Navbar = () => {
    return (
        <nav className="navbar">
            <h2>HotelBook</h2>
            <div>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/services">Services</Link>
                <Link to="/booking">Booking</Link>
                <Link to="/signup">Signup</Link>
                <Link to="/login">Login</Link>

            </div>
            <Outlet />
        </nav>
    )
}

export default Navbar;