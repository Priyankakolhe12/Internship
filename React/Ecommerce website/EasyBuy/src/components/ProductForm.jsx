import ImageUpload from "./ImageUpload";

function ProductForm({
  formData,
  setFormData,
  preview,
  setPreview,
  addProduct
}) {

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...formData,
      image: preview,
      createdAt: new Date().toLocaleDateString(),
    };

    addProduct(newProduct);

    setFormData({
      name: "",
      price: "",
      category: "",
      image: null,
    });

    setPreview(null);
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-10">

      <h2 className="text-4xl font-bold mb-10 text-center text-slate-900">
        Add Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 text-lg">

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-4 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-4 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-4 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
          <option value="Home">Home</option>
        </select>

        <ImageUpload
          preview={preview}
          handleImageChange={handleImageChange}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-4 rounded-lg text-xl font-semibold hover:bg-blue-700 transition"
        >
          Add Product
        </button>

      </form>

    </div>
  );
}

export default ProductForm;
