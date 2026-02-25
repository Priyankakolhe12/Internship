import { useState } from "react";
import { useEffect } from "react";

function Practicemap2() {
  const products = [
    { id: 1, name: "Phone", price: 10000 },
    { id: 2, name: "Shoes", price: 2000 },
    { id: 3, name: "Laptop", price: 60000 },
  ];

  const [showExpensive, setShowExpensive] = useState(false);

  useEffect(() => {
    console.log("All Products are showed");
  }, [showExpensive]);

  const filteredProducts = showExpensive
    ? products.filter((products) => products.price > 5000)
    : products;
  return (
    <>
      <h1>Product List</h1>
      <button onClick={() => setShowExpensive(true)}>Show Expensive</button>
      <button onClick={() => setShowExpensive(false)}>Show All</button>
      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} - {product.price}
          </li>
        ))}
      </ul>
    </>
  );
}
export default Practicemap2;
