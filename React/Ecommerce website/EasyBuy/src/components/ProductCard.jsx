function ProductCard({ product, index, openModal, deleteProduct }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-6 space-y-2 text-lg">

        <h3 className="text-2xl font-semibold text-slate-900">
          {product.name}
        </h3>

        <p className="text-slate-600">
          Category: {product.category}
        </p>

        <p className="text-blue-600 font-semibold text-xl">
          ₹ {product.price}
        </p>

        <p className="text-sm text-slate-400">
          Created: {product.createdAt}
        </p>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => openModal(index, product)}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Edit
          </button>

          <button
            onClick={() => deleteProduct(index)}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;
