import { useState } from "react";
import ProductCard from "../components/ProductCard";
import EditModal from "../components/EditModal";
import SearchFilter from "../components/SearchFilter";

function Products({ products, deleteProduct, updateProduct }) {
  const [search, setSearch] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedData, setEditedData] = useState({});

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    product.price >= Number(min || 0) &&
    product.price <= Number(max || Infinity)
  );

  const openModal = (index, product) => {
    setEditingIndex(index);
    setEditedData(product);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSave = () => {
    updateProduct(editingIndex, editedData);
    closeModal();
  };

  return (
    <div className="max-w-6xl mx-auto">

      <h2 className="text-4xl font-bold mb-10 text-center">
        Products
      </h2>

      <SearchFilter
        setSearch={setSearch}
        setMin={setMin}
        setMax={setMax}
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {filteredProducts.map((product, index) => (
          <ProductCard
            key={index}
            product={product}
            index={index}
            openModal={openModal}
            deleteProduct={deleteProduct}
          />
        ))}

      </div>

      <EditModal
        isOpen={isModalOpen}
        editedData={editedData}
        setEditedData={setEditedData}
        handleSave={handleSave}
        closeModal={closeModal}
      />

    </div>
  );
}

export default Products;
