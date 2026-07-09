"use client";
import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function Cart(){
    const cartItems=useSelector((state)=>state.cart.items);

    return(
        <div className="cart-container">
            <h1>🛒 Shopping Cart</h1>
            {
                cartItems.length===0?(
                <h2>Your Cart is Empty</h2>
                ) :(
                <>
                {cartItems.map(item=>(
                    <CartItem key={item.id}item={item}/>
                ))}
                <CartSummary />
                </>
)}
                
        </div>
    );
}