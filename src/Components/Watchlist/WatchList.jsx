import { useContext } from "react";
import { WatchListContext } from "./WatchListContext";
import ProductRender from "../Product/ProductRender";

const Watchlist = () => {
  const { watchList } = useContext(WatchListContext);

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          My Wishlist
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          {watchList.length} saved products
        </p>
      </div>

      {/* Products */}
      {watchList.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">

          {watchList.map((item) => (
            <ProductRender
              key={item.id}
              Product={item}
            />
          ))}

        </div>
      ) : (

        /* Empty Wishlist */
        <div className="flex flex-col items-center justify-center py-20 text-center">

          <i className="ri-heart-line text-6xl text-gray-300"></i>

          <h2 className="text-xl font-semibold text-gray-800 mt-4">
            Your Wishlist is Empty
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Save your favourite products here.
          </p>

        </div>

      )}

    </section>
  );
};

export default Watchlist;