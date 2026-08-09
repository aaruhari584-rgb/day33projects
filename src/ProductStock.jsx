import React, { useState } from "react";

function ProductStock() {

  const [inStock, setInStock] = useState(true);

  return (
    <div>

      <h2>Product Stock Checker</h2>

      <h3>Product: Laptop</h3>

      {inStock ? (
        <p>In Stock</p>
      ) : (
        <p>Out of Stock</p>
      )}

      <button onClick={() => setInStock(!inStock)}>
        {inStock ? "Mark Out of Stock" : "Mark In Stock"}
      </button>

    </div>
  );
}

export default ProductStock;