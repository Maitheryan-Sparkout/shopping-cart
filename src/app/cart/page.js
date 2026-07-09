"use client"
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Cart from "@/components/Cart";

export default function Page() {
    const [selectedCategory, setSelectedCategory]=useState("All");
    const[search,setSearch]=useState("");

    return(
<>
<Navbar
selectedCategory={selectedCategory}
setSelectedCategory={setSelectedCategory}
search={search}
setSearch={setSearch}
/>
    <Cart />
    </>
    )
}