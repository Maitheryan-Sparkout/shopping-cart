"use client";
import products from "../data/products.json";
import ProductCard from "./ProductCard";

export default function ProductList(){
    return(
        <div className="product-list">
            {products.map((product)=>(
                <ProductCard className="kids"
                key={product.id}
                product={product}
                />
            ))}
        </div>
    );
}