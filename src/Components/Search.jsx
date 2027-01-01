
import ProductData from "./Product/ProductData.js";
import ProductRender from "./Product/ProductRender.jsx";

import { useNavigate } from "react-router-dom";

const Search = ({ search, setSearch }) => {
  const navigate = useNavigate();

  const filter = ProductData.filter((item) => {
    const cleanSearch = search.toLowerCase().trim();

    return item.name.toLowerCase().includes(cleanSearch);
  });

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <button
          onClick={() => navigate(-1)}
          className="text-2xl"
          aria-label="Go back"
        >
          <i className="ri-arrow-left-line"></i>
        </button>

        <h1 className="text-2xl font-bold">
          Search Products
        </h1>

      </div>

      {/* Search Input */}
      <div className="flex items-center gap-3 border border-slate-300 bg-white rounded-xl px-4 py-3 mb-8 md:hidden">

        <i className="ri-search-line text-xl text-slate-500"></i>

        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
          className="w-full outline-none"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <i className="ri-close-circle-line text-xl"></i>
          </button>
        )}

      </div>

      {/* Search Results */}
      {!search.trim() ? (

        <p className="text-center text-slate-500">
          Search your favourite products.
        </p>

      ) : filter.length === 0 ? (

        <p className="text-center text-slate-500">
          No products found.
        </p>

      ) : (

        <div className="grid grid-cols-[repeat(auto-fill,180px)] justify-center gap-4 md:grid-cols-[repeat(auto-fill,200px)]">

          {filter.map((item) => (
            <ProductRender
              key={item.id}
              Product={item}
            />
          ))}

        </div>

      )}

    </div>
  );
};

export default Search;
