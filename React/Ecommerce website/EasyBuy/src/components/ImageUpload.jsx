function ImageUpload({ preview, handleImageChange }) {
  return (
    <div className="space-y-4">

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="block w-full text-lg file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0  file:bg-blue-600 file:text-white  hover:file:bg-blue-700"
        required
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="w-full h-56 object-cover rounded-xl"
        />
      )}

    </div>
  );
}

export default ImageUpload;
