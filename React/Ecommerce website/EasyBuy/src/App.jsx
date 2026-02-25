import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Help from "./pages/Help";
import Setting from "./pages/Settings";

function App() {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const updateProduct = (index, updatedProduct) => {
    const updated = [...products];
    updated[index] = updatedProduct;
    setProducts(updated);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-slate-100">

        <Header />

        <main
          className="grow py-16 text-lg"
          style={{
            backgroundImage: "url('/bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <Routes>
              <Route path="/" element={<Home addProduct={addProduct} />} />
              <Route
                path="/products"
                element={
                  <Products
                    products={products}
                    deleteProduct={deleteProduct}
                    updateProduct={updateProduct}
                  />
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/help" element={<Help />} />
              <Route path="/settings" element={<Setting />} />
            </Routes>
          </div>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
