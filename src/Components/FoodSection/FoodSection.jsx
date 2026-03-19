import React, { use, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import SingleFood from '../SingleFood/SingleFood';
import "./FoodSection.css"
import Cart from '../Cart/Cart';


const FoodSection = ({foodFetchRes}) => {
    const data = use(foodFetchRes);
    const foods = data.meals;  //This is the array of object


    const [cart,setCart]=useState([]);
    const addToCart = (foodData) =>{
        setCart([...cart,foodData]);
    }
    const handleOrder = () =>{
        setCart([]);
        toast.success("Order Completed!");
    }


    return (
        <div className='food-container-parent'>
        <div className='food-container'>
           {
            foods.map((food)=><SingleFood addToCart={addToCart} food={food}></SingleFood>)
           }
        </div>

        <div className='food-cart-section'>
            <Cart cart={cart}></Cart>
            <button style={{
            padding: "10px",
            backgroundColor: "rgb(255, 166, 0)",
            fontSize: "15px",
            border: "none",
            borderRadius: "10px"
        }}  onClick={handleOrder}>Order Now</button>
        </div>
        <ToastContainer />
        </div>
    );
};

export default FoodSection;