
import ProductData from "../Product/ProductData";



export const addToCart = (cart, id) => {
  const MAX_QUANTITY = 10;
  const find = ProductData.find(
    (item) => item.id === Number(id)
  );
if(!find){
  return{
    success: false,
    message: "Product not found"
  }
}
  const existingProduct = cart.find(
    (item) => item.id === Number(id)
  );

  if (existingProduct) {

    const updatedCart = cart.map((item) => {
      if (item.id === existingProduct.id) {
       if(item.quantity < MAX_QUANTITY && item.quantity < item.stock){
        return {
          ...item,
          quantity: item.quantity + 1
        };
       }
      }

      return item;
    });

    return updatedCart;

  } else {
  const {id, name, price, images, stock} = find;
  const newProduct = {
    id,
    name,
    price,
    image:images[0],
    quantity: 1,
    stock
  }
   
return [...cart, newProduct]
  }
};