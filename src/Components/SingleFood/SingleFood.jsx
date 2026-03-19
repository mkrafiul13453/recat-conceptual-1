import React from 'react';
import "./SingleFood.css"
import Button from '../Button/Button';


const SingleFood = ({food,addToCart}) => {
    return (
        <div className='card'>
            <img src={food.strMealThumb} alt="" />
            <p>{food.strMeal}</p>
            <Button addToCart={addToCart} food={food}></Button>
        </div>
    );
};

export default SingleFood;