import React from 'react';
import NavImage from "../../assets/foodLogo.png"

const Navbar = () => {
    return (
    <nav className='nav-container'>
        <div className='nav-left'>
            <img src={NavImage} alt="" />
            <p>Meal Hub</p>
        </div>

        <div className='nav-right'>
            <p>Home</p>
            <p>About</p>
            <p>Contacts</p>
            <p>Orders</p>
            <p>Blogs</p>
        </div>
    </nav>
    );
};

export default Navbar;