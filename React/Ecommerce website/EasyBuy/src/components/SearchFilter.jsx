function SearchFilter({ setSearch, setMin, setMax }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 text-lg">

      <input
        type="text"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
        className="border p-4 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="number"
        placeholder="Min Price"
        onChange={(e) => setMin(e.target.value)}
        className="border p-4 rounded-lg w-full sm:w-40 focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="number"
        placeholder="Max Price"
        onChange={(e) => setMax(e.target.value)}
        className="border p-4 rounded-lg w-full sm:w-40 focus:ring-2 focus:ring-blue-500"
      />

    </div>
  );
}

export default SearchFilter;
