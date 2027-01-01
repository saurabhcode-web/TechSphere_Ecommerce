 
import { createContext, useState } from "react";
import { addToCart as addProduct } from "./Cart";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const handleAddToCart = (id) => {

    const result = addProduct(cart, id);
    

    if (Array.isArray(result)) {
      setCart(result);
      setMessage("Product Add To Cart Successfully");
      setTimeout(()=>{
        setMessage("");
      },2500)
    }

  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        handleAddToCart,
        message
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
