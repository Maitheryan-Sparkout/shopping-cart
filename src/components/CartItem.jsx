"use client";
import { useDispatch } from "react-redux";
import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
} from "@/features/cart/cartSlice";

export default function CartItem({item}){
    const dispatch=useDispatch();

    return (
        <div className="cart-item">
    <img src={item.image} alt={item.name} className="cart-image" />

    <div className="cart-details">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p className="price">₹ {item.price}</p>

        <div className="quantity">
        <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
        </div>

        <button
        className="remove-btn"
        onClick={() => dispatch(removeFromCart(item.id))}
        >
        Remove
        </button>
    </div>
    </div>
);
}
    