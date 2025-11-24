import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, pendingQty = {}, onIncrement, onDecrement, onAddToCart }) {
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          pendingQty={pendingQty[p.id] || 0}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
