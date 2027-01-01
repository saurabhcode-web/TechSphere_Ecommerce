
import { Link } from "react-router-dom";

const OrderSuccess = () => {

  const confetti = Array.from({ length: 45 });

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10 overflow-hidden relative">

      {/* Confetti */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {confetti.map((_, index) => (
          <span
            key={index}
            className="confetti"
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 15) * 0.15}s`,
              backgroundColor: [
                "#2563eb",
                "#22c55e",
                "#f59e0b",
                "#ec4899",
                "#a855f7"
              ][index % 5]
            }}
          />
        ))}
      </div>

      {/* Success Card */}
      <div className="relative z-10 bg-white max-w-lg w-full rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-12 text-center">

        {/* Success Icon */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-7 animate-bounce">
          <i className="ri-check-double-line text-5xl text-green-600"></i>
        </div>

        <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">
          Order Confirmed
        </span>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
          Thank You!
        </h1>

        <p className="text-slate-500 mt-4 leading-relaxed">
          Your order has been confirmed successfully.
          We are getting everything ready for you!
        </p>

        {/* Order Details */}
        <div className="bg-slate-50 rounded-2xl p-5 mt-8 text-left">

          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">
              Order Status
            </span>

            <span className="text-green-600 font-semibold text-sm">
              Confirmed
            </span>
          </div>

          <div className="border-t border-slate-200 my-4"></div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">
              Payment Status
            </span>

            <span className="font-semibold text-slate-800 text-sm">
              Pending
            </span>
          </div>

        </div>

        <p className="text-sm text-slate-500 mt-6">
          We appreciate your trust in TechSphere.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">

          <Link
            to="/"
            className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="flex-1 border border-slate-300 hover:bg-slate-50 text-slate-700 py-3 rounded-xl font-semibold transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
