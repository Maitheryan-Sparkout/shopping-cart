"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage(){
    const router=useRouter();

    const[user, setUser]=useState({
        name:"",
        email:"",
        phone:"",
        password:"",
        confirmPassword:"",
    });
const handleChange=(e)=>{
    setUser({
        ...user,
        [e.target.name]: e.target.value,
    });
};

const handleRegister=(e)=>{
    e.preventDefault();

    if(user.password !== user.confirmPassword){
        alert("Passwords Do Not Match!");
        return;
    }

    const existingUser=JSON.parse(localStorage.getItem("user"));
    if(existingUser && existingUser.email ===user.email){
        alert("User already registered!");
        return;
    }
    localStorage.setItem(
        "user",
        JSON.stringify({
            name:user.name,
            email:user.email,
            phone:user.phone,
            password:user.password,
        })
    );
    alert("Registration Successful!");
    router.push("/login");
};
return(
    <div className="register">
        <h1>🛍️ KidzCart  🧸</h1>
        <div className="register-card">
            
            <h2>Create Account</h2>
            <form onSubmit={handleRegister}>
                <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={user.name}
                onChange={handleChange}
                required />
                
                <input 
                type="text"
                name="email"
                placeholder="Email Address"
                value={user.email}
                onChange={handleChange}
                required />

                <input 
                type="text"
                name="phone"
                placeholder="Mobile"
                value={user.phone}
                onChange={handleChange}
                required />

                <input
                type="text"
                name="password"
                placeholder="Password"
                value={user.password}
                onChange={handleChange}
                required />

                <input 
                type="text"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={user.confirmPassword}
                onChange={handleChange}
                required />

                <button type="submit">
                    Register
                </button>
            </form>
            <p className="login-link">
                Already have an account?
                <span onClick={()=>router.push("/login")}>
                    Login
                </span>
            </p>
        </div>
    </div>
);
}