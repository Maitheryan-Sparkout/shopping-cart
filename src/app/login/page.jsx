"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage(){
const router = useRouter();

const[email,setEmail]=useState("");
const[password, setPassword]=useState("");

const handleLogin=(e)=>{
    e.preventDefault();

    const saveUser=JSON.parse(localStorage.getItem("user"));
    if(
        saveUser && 
        email === saveUser.email &&
        password === saveUser.password
    ){
        localStorage.setItem("isLoggedIn", "true");
        router.push("/");
    }else{
        alert("Invalid Email or Password");
    }
};

return(
    <div className="login">
        <h1>🛍️ KidzCart     🧸</h1>
    <div className="login-card">
        
        <p>Welcome Back</p>

        <form onSubmit={handleLogin}>
        <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        required
        />
        <button type="submit" >
            Login
        </button>
        </form>
        <p className="register-link">
            Don't have an account?{" "}
            <span onClick={()=>router.push("/register")}>
                Register
            </span>
        </p>
    </div> 
    </div>
);
}