"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";
import {addToCart} from "@/features/cart/cartSlice";

export default function ProductCard({product}){
    const dispatch= useDispatch();
    const handleAddToCart=()=>{
        dispatch(addToCart(product))
    };
    return(
        
        <div className="product-card">
            <Image
            src={product.image}
            alt={product.name}
            width={230}
            height={250}
            className="product-image"
            />
            
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>₹ {product.price}</h3>
            <span className="rating">⭐ {product.rating}</span>
            <button onClick={handleAddToCart}>
                Add To Cart
            </button>
        </div>
    );
}