import React from 'react';

const Cart = ({cart}) => {
    
    return (
        <div>
            <h1>Here is your all ordered food and you will enjoy it </h1>
            {
                cart.map((c)=>
                <h1>{c.strMeal}</h1>
            )
            }
        </div>
    );
};

export default Cart;