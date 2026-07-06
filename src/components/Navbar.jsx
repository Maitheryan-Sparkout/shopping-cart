"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function Navbar(){
    const router=useRouter();

    const cartItems=useSelector((state)=>state.cart.items);
    const totalQuantity=cartItems.reduce(
        (total,item)=>total+item.quantity,
        0
    );
    const handleLogout=()=>{
        localStorage.removeItem("isLoggedIn");
        router.push("/login");
    };
    return(
        <nav className="navbar">
            <div className="logo">
                🛍️ Kids Wear
            </div>
            <ul className="nav-links">
                <li>
                    <Link href="/">🏠 Home</Link>
                </li>
                <li>
                    <Link href="/cart">
                    🛒 Cart
                    <span className="badge">{ totalQuantity}</span>
                    </Link>
                </li>

                <li>
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </li>
            </ul>
        </nav>
    );
}