"use client";
import products from "../data/products.json";
import ProductCard from "./ProductCard";

export default function ProductList({selectedCategory,search}){
    
    const filteredProducts=products.filter((product)=>{
        const matchCategory=
    selectedCategory === "All" ||
    product.category === selectedCategory;
    const matchSearch =
    product.name.toLowerCase().includes(search.toLowerCase()) || 
    product.category.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
    });
    return(
        <div className="product-list">
            {filteredProducts.map((product)=>(
                <ProductCard  className="kids"
                key={product.id}
                product={product}
                />
            ))}
        </div>
    );
}