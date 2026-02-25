import { useState } from "react";
import ProductForm from "../components/ProductForm";

function Home({ addProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  return (
    <ProductForm
      formData={formData}
      setFormData={setFormData}
      preview={preview}
      setPreview={setPreview}
      addProduct={addProduct}
    />
  );
}

export default Home;
