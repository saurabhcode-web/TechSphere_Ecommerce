
import ProductData from "../Product/ProductData"



export const addWatchList = (id, watchList, setWatchList)=>{
 
const find = ProductData.find((item)=> item.id === Number(id));

if(!find){
  return{
    message:"Product not found"
  }
};
 
const checkProduct = watchList.find((item)=> item.id === Number(id));
if(checkProduct){
  const filter = watchList.filter((item)=> item.id !== Number(id));
  return setWatchList(filter)
}else{
  const {name, discount, images, originalPrice, price, brand, rating, reviewCount, id} = find;
  const newProduct = {
    id,
    name,
    discount,
    images,
    originalPrice,
    price,
    brand,
    rating,
    reviewCount
  }
  setWatchList((prev)=>[
    ...prev,
    newProduct
  ])
}
};