import React from 'react';
import "./Button.css"

const Button = ({addToCart,food}) => {
    return (
        <div>
            <button onClick={()=>addToCart(food)} className='add-to-cart-btn'>Add to cart</button>
        </div>
    );
};

export default Button;