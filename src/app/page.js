"use client";
import { useState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";


export default function Page() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const[search,setSearch]=useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  return (
    <>
    <Navbar 
    selectedCategory={selectedCategory}
    setSelectedCategory={setSelectedCategory}
    search={search} setSearch={setSearch} />
    <ProductList selectedCategory={selectedCategory}
    search={search} />
    
    </>
  );
}