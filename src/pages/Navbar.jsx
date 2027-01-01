
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../Components/Cart/CartContext";
import { WatchListContext } from "../Components/WatchList/WatchListContext";


const Navbar = ({search, setSearch}) => {
  const [isOpen, setIsOpen] = useState(false);
const {message, cart} = useContext(CartContext);
const CartNumber = cart.length;
  const navigate = useNavigate();

const {watchList} = useContext(WatchListContext);
const number = watchList.length;
  return (
    <>
      <nav className="relative w-full h-16 bg-white  flex items-center justify-between px-4 md:px-6 lg:px-8 shadow-lg">

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <i className={isOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>

        {/* Logo */}
        <h1 className="font-poppins font-semibold text-xl md:text-2xl">
          Tech<span className="text-blue-600">Sphere</span>
        </h1>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-5">

          {/* Search */}
          <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
            <i className="ri-search-line"></i>
            <input
              type="search"
              placeholder="Search products..."
              className="outline-none"
              value={search}
              onChange={(e)=> setSearch(e.target.value)}
            />
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 font-semibold
            [&_a:hover]:text-blue-600 [&_a]:no-underline">

            <Link to="/">Home</Link>
            <Link to="/category">Category</Link>
            <Link to="/about">About</Link>
            

          </div>
        </div>

        {/* Account and shopping icons */}
        {/* Account and shopping icons */}
<div className="flex items-center gap-3 text-xl md:text-2xl">

{/* Mobile Search */}
<button
  onClick={() => navigate("/search")}
  className="md:hidden"
  aria-label="Open search"
>
  <i className="ri-search-line"></i>
</button>



<i
  className="ri-heart-3-line relative cursor-pointer text-2xl"
  onClick={() => navigate("/watchlist")}
>
  {number > 0 && (
    <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[9px] font-bold text-white leading-none">
      {number > 99 ? "99+" : number}
    </span>
  )}
</i>

  <i className="ri-shopping-cart-line relative text-2xl cursor-pointer" onClick={()=> navigate("/Cart")}>
  {CartNumber > 0 && (
    <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[9px] font-bold text-white leading-none">
      {CartNumber > 99 ? "99+" : CartNumber}
    </span>
  )}

  </i>

</div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 z-50 w-full bg-white shadow-lg p-5 flex flex-col gap-5 font-semibold md:hidden">

            <Link onClick={() => setIsOpen(false)} to="/">Home</Link>
            <Link onClick={() => setIsOpen(false)} to="/category">Category</Link>
            <Link onClick={() => setIsOpen(false)} to="/about">About</Link>
            

          </div>
        )}

      </nav>
      {message && (
  <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg">
    <i className="ri-checkbox-circle-fill mr-2"></i>
    {message}
  </div>
)}
    </>
  );
};

export default Navbar;
