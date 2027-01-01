
import { useParams, useNavigate } from "react-router-dom";
import ProductData from "./Product/ProductData";
import { useState, useContext } from "react";
import ProductRender from "./Product/ProductRender";
import {WatchListContext} from "./WatchList/WatchListContext"


const ProductDetails = () => {
  const { id } = useParams();
  
  

  const Product = ProductData.find(
    (item) => item.id === Number(id)
  );
  const RenderProduct = ProductData.filter((item)=> item.category === Product.category && item.id !== Product.id)
  const navigate = useNavigate();


  const [count, setCount] = useState(1);

  const handleOrder = ()=>{
    navigate(`/order/${Product.id}`,{
      state:{
        quantity: count
      }
    })
  }
  const [selectedIndex, setSelectedIndex] = useState(0);

  const subtractCount = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const addCount = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  if (!Product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Product Not Found
          </h1>
          <p className="text-gray-500 mt-2">
            The product you are looking for does not exist.
          </p>
        </div>
      </div>
    );
  }

  const TotalPrice = Product.price * count;
 
  const {watchList, handleAddWatchList} = useContext(WatchListContext);
  const isInWatchList = watchList.some(
    (item) => item.id === Number(id)
  );

  return (
    <>
    <section className="min-h-screen bg-slate-50 py-8 md:py-14 px-4 sm:px-6 lg:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Product Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">

          {/* LEFT: Product Gallery */}

          <div className="flex flex-col gap-4">

            {/* Main Image */}

            <div className="h-[300px] sm:h-[400px] md:h-[480px] bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-center overflow-hidden relative">
           
            <button
  className="absolute right-2 top-2"
  onClick={() => handleAddWatchList(id)}
>
  <i
    className={`text-2xl ${
      isInWatchList
        ? "ri-heart-3-fill text-pink-600"
        : "ri-heart-add-line"
    }`}
  ></i>
</button>
              <img
                className="w-full h-full object-contain"
                src={Product.images[selectedIndex]}
                alt={Product.name}
              />

            </div>

            {/* Thumbnail Images */}

            <div className="flex gap-3 overflow-x-auto pb-2">

              {Product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl border-2 p-2 bg-white transition-all
                  ${
                    selectedIndex === index
                      ? "border-blue-600 shadow-md"
                      : "border-slate-200 hover:border-blue-300"
                  }`}
                >

                  <img
                    className="w-full h-full object-contain"
                    src={image}
                    alt={`${Product.name} ${index + 1}`}
                  />

                </button>
              ))}

            </div>

          </div>


          {/* RIGHT: Product Information */}

          <div className="flex flex-col gap-5">

            {/* Product Name */}

            <div>

              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                TechSphere Collection
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2">
                {Product.name}
              </h1>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Experience premium quality and powerful performance
                with this product.
              </p>

            </div>


            {/* Price */}

            <div className="bg-white rounded-xl border border-slate-200 p-5">

              <div className="flex items-center gap-3 flex-wrap">

                <h2 className="text-3xl font-bold text-blue-700">
                  ₹{Product.price}
                </h2>

                <span className="text-lg text-slate-400 line-through">
                  ₹{Product.originalPrice}
                </span>

              </div>

              <p className="text-sm text-green-600 font-medium mt-2">
                Special Price Available
              </p>

            </div>


            {/* Quantity */}

            <div className="bg-white border border-slate-200 rounded-xl p-5">

              <h2 className="font-semibold text-slate-800 mb-4">
                Select Quantity
              </h2>

              <div className="flex items-center justify-between gap-3 flex-wrap">

                <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden">

                  <button
                    onClick={subtractCount}
                    disabled={count === 1}
                    className="w-11 h-11 text-xl font-bold hover:bg-slate-100 disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="w-12 text-center font-semibold">
                    {count}
                  </span>

                  <button
                    onClick={addCount}
                    disabled={count === 10}
                    className="w-11 h-11 text-xl font-bold hover:bg-slate-100 disabled:opacity-40"
                  >
                    +
                  </button>

                </div>

                <div className="text-right">

                  <p className="text-sm text-slate-500">
                    Total Price
                  </p>

                  <h2 className="text-xl font-bold text-slate-900">
                    ₹{TotalPrice}
                  </h2>

                </div>

              </div>

            </div>


            {/* Action Buttons */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              <button
                className="py-3 px-5 rounded-xl bg-slate-200 text-slate-800 font-semibold hover:bg-slate-300 transition"
                onClick={()=> window.history.back()}
              >
                Cancel
              </button>

              
             <button
                className="py-3 px-5 rounded-xl bg-blue-700 text-white font-semibold hover:bg-blue-800 transition shadow-lg shadow-blue-700/20 flex justify-center"
                onClick={handleOrder}
              >
                <i className="ri-shopping-cart-line mr-2"></i>
                Order Now
                </button>
              

            </div>


            {/* Specifications */}

            <div className="bg-white border border-slate-200 rounded-xl p-5">

              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Product Specifications
              </h2>

              <div className="flex flex-col">

                {Object.entries(Product.specifications).map(
                  ([key, value]) => (

                    <div
                      key={key}
                      className="flex justify-between gap-4 py-3 border-b border-slate-100 last:border-none"
                    >

                      <span className="text-sm sm:text-base text-slate-500 font-medium">
                        {key}
                      </span>

                      <span className="text-sm sm:text-base text-slate-800 font-semibold text-right">
                        {value}
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

    <div className="">
      {RenderProduct.map((item)=>(
        <ProductRender key={item.id} Product={item}/>
      ))}
    </div>
    </>
  );
};

export default ProductDetails;
