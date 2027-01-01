import ProductRender from "./ProductRender";
import { useState } from "react";
import ProductData from "./ProductData.js";

const Product = () => {
  const [category, setCategory] = useState("All");

  const categoryFilter = ProductData.filter((item) => {
    if (category === "All") return true;
    return item.category === category;
  });

  const Categories = [
    "All",
    ...new Set(ProductData.map((item) => item.category)),
  ];

  return (
    <>
      <section className="w-full py-5 md:py-8">

        {/* Category Header */}
        <div className="flex items-center justify-between px-4 md:px-8 mb-5">

          <div>
            <p className="text-xl md:text-2xl font-bold text-gray-900">
              Shop by Category
            </p>

            <p className="text-xs md:text-sm text-gray-500 mt-1">
              Explore products by your favourite category
            </p>
          </div>

          <button className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition">
            View all
            <i className="ri-arrow-right-line text-lg"></i>
          </button>

        </div>

        {/* Category Buttons */}
        <div className="w-full px-4 md:px-8 mb-6">

          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2">

            {Categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm md:text-base font-medium border transition-all duration-200
                  ${
                    category === item
                      ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600"
                  }`}
              >
                {item}
              </button>
            ))}

          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 md:gap-5 px-3 md:px-8">

          {categoryFilter.map((item) => (
            <ProductRender key={item.id} Product={item} />
          ))}

        </div>

      </section>
    </>
  );
};

export default Product;