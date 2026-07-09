"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function Navbar({
    selectedCategory,
    setSelectedCategory,
    search,
    setSearch,
}) {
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
                🛍️ KidzCart
            </div>
            <div className="nav-links">
                    <Link href="/">🏠 Home</Link>
                    <Link href="/cart">
                    🛒 Cart
                    <span className="badge">{ totalQuantity}</span>
                    </Link>

                </div>
                <div className="search-bar">
                    <input 
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}></input>
                    <button>🔍</button>
                </div>
                <div className="filter">
                    <select
                    value={
                        selectedCategory}
                    onChange={(e)=>setSelectedCategory(e.target.value)}>
                        <option value="All">All Products</option>
                        <option value="Boys">Boys</option>
                        <option value="Girls">Girls</option>
                        <option value="Shoes">Shoes</option>
                        <option value="Jackets">Jackets</option>
                        <option value="Bags">Bags</option>
                    </select>
                </div>
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
        </nav>
    );
}