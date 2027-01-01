
import { useContext } from "react";
import { CartContext } from "./CartContext";
import {useNavigate} from "react-router-dom"

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
const navigate = useNavigate()
  // Increase quantity
  const increaseQuantity = (id) => {
    const MAX_QUANTITY = 10;
  
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id &&
        item.quantity < MAX_QUANTITY &&
        item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove product
  const removeProduct = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Calculate total
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#080d19] text-white flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-5">🛒</div>

        <h1 className="text-3xl font-bold mb-3">
          Your Cart is Empty
        </h1>

        <p className="text-gray-400 mb-7">
          Looks like you haven't added anything yet.
        </p>

        <a
          // href="/"
          onClick={()=> navigate("/")}
          className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080d19] text-white px-4 sm:px-6 lg:px-12 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-blue-400 text-sm font-semibold mb-2">
            YOUR SHOPPING BAG
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold">
            Shopping Cart
          </h1>

          <p className="text-gray-400 mt-2">
            You have {cart.length} products in your cart.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Product List */}
          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#111a2b] border border-gray-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
              >

                {/* Image */}
                <div className="w-full sm:w-32 h-40 sm:h-32 bg-[#1a263b] rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-3"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between gap-4">

                  <div className="flex justify-between gap-3">

                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold">
                        {item.name}
                      </h2>

                      <p className="text-blue-400 font-semibold mt-2">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                   <div>
                   <button
                      onClick={() => removeProduct(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm h-fit"
                    >
                      Remove
                    </button>
                    <p className="text-green-400 font-semibold mt-2 flex items-center jsutify-center gap-1">
                       <p> Stock : </p> {item.stock}
                      </p>
                   </div>

                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4 bg-[#1a263b] rounded-lg p-1">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-9 h-9 rounded-md hover:bg-blue-600 transition"
                      >
                        −
                      </button>

                      <span className="min-w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
     disabled={item.quantity >= Math.min(item.stock, 10)}
                 onClick={() => increaseQuantity(item.id)}
               className="disabled:opacity-40 disabled:cursor-not-allowed w-9 h-9 rounded-md hover:bg-blue-600 transition"
                >
                     +
          </button>

                    </div>

                    <p className="font-bold text-lg">
                      {formatPrice(item.price * item.quantity)}
                    </p>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">

            <div className="bg-[#111a2b] border border-gray-800 rounded-2xl p-6 sticky top-24">

              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-400 mb-4">
                <span>Items ({cart.length})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-gray-400 mb-4">
                <span>Delivery</span>
                <span className="text-green-400">Free</span>
              </div>

              <div className="border-t border-gray-700 my-5" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-blue-400">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
              disabled={cart.length === 0}
                onClick={() => navigate("/order")}
                className="w-full mt-7 bg-blue-600 hover:bg-blue-700 py-3.5 rounded-xl font-semibold transition"
              >
                Proceed to Checkout
              </button>

              <p className="text-gray-500 text-xs text-center mt-4">
                Secure and easy checkout
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
