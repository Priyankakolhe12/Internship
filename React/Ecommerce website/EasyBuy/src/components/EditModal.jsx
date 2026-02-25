function EditModal({ isOpen, editedData, setEditedData, handleSave, closeModal }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Background */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={closeModal}
      ></div>

      {/* Modal Box */}
      <div className="relative bg-white w-full max-w-lg mx-4 rounded-3xl shadow-2xl p-8">

        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl"
        >
          ✕
        </button>

        <h3 className="text-3xl font-bold mb-8 text-center">
          Edit Product
        </h3>

        <div className="space-y-5 text-lg">

          <input
            type="text"
            value={editedData.name}
            onChange={(e) =>
              setEditedData({ ...editedData, name: e.target.value })
            }
            className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            value={editedData.price}
            onChange={(e) =>
              setEditedData({ ...editedData, price: e.target.value })
            }
            className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={editedData.category}
            onChange={(e) =>
              setEditedData({ ...editedData, category: e.target.value })
            }
            className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500"
          >
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Accessories">Accessories</option>
            <option value="Home">Home</option>
          </select>

        </div>

        <div className="flex gap-4 mt-10">
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Save Changes
          </button>

          <button
            onClick={closeModal}
            className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default EditModal;
