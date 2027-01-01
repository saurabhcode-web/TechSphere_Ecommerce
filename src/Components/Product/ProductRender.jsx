import { useContext } from "react";
import { CartContext } from "../Cart/CartContext";
import { Link } from "react-router-dom";
// import {addToCart} from "../Cart/Cart.js"
const ProductRender = ({ Product}) => {
const {handleAddToCart} = useContext(CartContext);

 
  return (
    <div className="w-full max-w-[220px] bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Product Image */}
      <Link to={`/product/${Product.id}`}>
        <div className="h-44 w-full bg-gray-50 overflow-hidden relative">
          <img
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            src={Product.images[0]}
            alt={Product.name}
          />

          {Product.discount > 0 && (
            <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              {Product.discount}% OFF
            </span>
          )}
        </div>
 
        {/* Product Information */}
        <div className="p-3">
          <p className="text-xs text-gray-500 font-medium">
            {Product.brand}
          </p>

          <h2 className="text-sm font-bold text-gray-900 mt-1 line-clamp-2 min-h-10">
            {Product.name}
          </h2>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-bold text-gray-900">
              ₹{Product.price.toLocaleString("en-IN")}
            </span>

            <span className="text-xs text-gray-400 line-through">
              ₹{Product.originalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex items-center gap-1 mt-2 text-sm">
            <i className="ri-star-fill text-yellow-500"></i>
            <span className="font-semibold text-gray-700">
              {Product.rating}
            </span>
            <span className="text-gray-400 text-xs">
              ({Product.reviewCount} reviews)
            </span>
          </div>
        </div>
      </Link>

      {/* Add To Cart Button */}
      <div className="px-3 pb-3">
        <button
          onClick={() => handleAddToCart(Product.id)}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-900 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-colors duration-200 active:scale-95"
        >
          <i className="ri-shopping-cart-line text-lg"></i>
          Add to Cart
        </button>
        
      </div>

    </div>
  );
};

export default ProductRender;
