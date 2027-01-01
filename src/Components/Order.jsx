


import { useState,  useContext} from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import ProductData from "./Product/ProductData";
import {CartContext} from "./Cart/CartContext"

const Order = () => {
  const [addressType, setAddressType] = useState("Home");
  const [payment, setPayment] = useState("COD");
  // const location = useLocation();
  // const {cart} = useContext(CartContext);
  // const quantity = location.state?.quantity || 1;

  // const {id} = useParams();
  // const find = ProductData.find((item)=> item.id === Number(id));
  // const subtotal = find.price * quantity;
  // const delivary = find.delivery.delivaryFee;
  // const total = subtotal + delivary;
  const { cart } = useContext(CartContext);

const { id } = useParams();
const location = useLocation();

const quantity = location.state?.quantity || 1;

const orderItems = id
  ? (() => {
      const product = ProductData.find(
        (item) => item.id === Number(id)
      );

      return product
        ? [{ ...product, quantity }]
        : [];
    })()
  : cart;
  const subtotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryProduct = orderItems[0]
  ? ProductData.find((item) => item.id === orderItems[0].id)
  : null;

const delivary = deliveryProduct?.delivery?.delivaryFee || 0;

const total = subtotal + delivary;

  const navigate = useNavigate();
 const confirm = ()=>{
   navigate("/order-success")
 };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Checkout
          </h1>
          <p className="text-slate-500 mt-2">
            Complete your details to place your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Section */}
          <div className="lg:col-span-2 space-y-6">

            {/* Customer Details */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

              <h2 className="text-xl font-bold mb-5">
                Contact Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600 sm:col-span-2"
                />

              </div>
            </section>

            {/* Delivery Address */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

              <h2 className="text-xl font-bold mb-5">
                Delivery Address
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="House / Flat Number"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="Street / Area"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="Landmark (Optional)"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="City"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="State"
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="PIN Code"
                  maxLength={6}
                  className="border rounded-xl p-3 outline-none focus:border-blue-600"
                />

              </div>

              <div className="mt-6">
                <p className="font-semibold mb-3">
                  Address Type
                </p>

                <div className="flex flex-wrap gap-3">

                  {["Home", "Work", "Other"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAddressType(type)}
                      className={`px-5 py-2 rounded-xl border ${
                        addressType === type
                          ? "bg-blue-900 text-white border-blue-900"
                          : "bg-white text-slate-700"
                      }`}
                    >
                      {type}
                    </button>
                  ))}

                </div>
              </div>

              <textarea
                placeholder="Delivery Instructions (Optional)"
                rows="3"
                className="w-full border rounded-xl p-3 mt-5 outline-none focus:border-blue-600 resize-none"
              />

            </section>

            {/* Payment Method */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

              <h2 className="text-xl font-bold mb-5">
                Payment Method
              </h2>

              <div className="space-y-3">

                {[
                  { id: "COD", label: "Cash on Delivery" },
                  { id: "UPI", label: "UPI Payment" },
                  { id: "Card", label: "Credit / Debit Card" }
                ].map((item) => (

                  <label
                    key={item.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${
                      payment === item.id
                        ? "border-blue-900 bg-blue-50"
                        : "border-slate-200"
                    }`}
                  >

                    <input
                      type="radio"
                      name="payment"
                      value={item.id}
                      checked={payment === item.id}
                      onChange={() => setPayment(item.id)}
                      className="accent-blue-900"
                    />

                    <span className="font-medium">
                      {item.label}
                    </span>

                  </label>

                ))}

              </div>

            </section>

          </div>

          {/* Right Section */}
          <div>

           
<section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 lg:sticky lg:top-6">

<h2 className="text-xl font-bold mb-6">
  Order Summary
</h2>

{/* Products */}
{orderItems.map((item) => (
  <div key={item.id} className="flex gap-4 mb-6">

    <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
      <img
        src={item.image || item.images?.[0]}
        alt={item.name}
        className="w-full h-full object-cover"
      />
    </div>

    <div className="flex-1">
      <h3 className="font-semibold">
        {item.name}
      </h3>

      <p className="text-sm text-slate-500">
        Quantity: {item.quantity}
      </p>

      <p className="font-bold mt-1">
        ₹{item.price * item.quantity}
      </p>
    </div>

  </div>
))}

<div className="border-t pt-5 space-y-3">

  <div className="flex justify-between text-slate-600">
    <span>Subtotal</span>
    <span>₹{subtotal}</span>
  </div>

  <div className="flex justify-between text-slate-600">
    <span>Delivery Fee</span>
    <span>₹{delivary}</span>
  </div>

  <div className="border-t pt-4 flex justify-between font-bold text-lg">
    <span>Total</span>
    <span className="text-blue-900">
      ₹{total}
    </span>
  </div>

</div>

{/* Buttons */}
<div className="mt-7 space-y-3">

  <button
    type="button"
    className="w-full bg-blue-900 hover:bg-blue-950 text-white py-3 rounded-xl font-semibold transition"
    onClick={confirm}
  >
    Confirm Order
  </button>

  <button
    type="button"
    className="w-full border border-red-300 text-red-600 hover:bg-red-50 py-3 rounded-xl font-semibold transition"
    onClick={() => window.history.back()}
  >
    Cancel Order
  </button>

</div>

<p className="text-xs text-center text-slate-400 mt-5">
  Your information is used to process your order.
</p>

</section>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Order;
