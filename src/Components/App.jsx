import Home from "./pages/Home"
import Navbar from "./pages/Navbar"
import {useState} from "react"
import Search  from './Components/Search.jsx'
import {Routes , Route} from "react-router-dom"
import ProductDetails from "./Components/ProductDetails"
import Order from "./Components/Order";
import OrderSucess from "./Components/OrderSucess";
import Product from "./Components/Product/Product";
import {CartProvider} from "./Components/Cart/CartContext";
import Cart from "./Components/Cart/Cart.jsx" 
import About from "./pages/About"

import WatchList from "./Components/WatchList/WatchList.jsx";
import WatchListProvider from "./Components/WatchList/WatchListContext"
function App() { 
  const [search, setSearch] = useState("")

  return(
    <>
    
    <CartProvider>
      <WatchListProvider>
    <Navbar search={search} setSearch={setSearch}/>
   <Routes>
     <Route path="/" element={search.trim() ? ( <Search search={search}/>): (<Home/>)}/>
     <Route  path="/search" element={<Search search={search} setSearch={setSearch} /> }/>
     <Route path="/product/:id" element={<ProductDetails/>} />
     <Route path="/order" element={<Order />} />
     <Route path="/order/:id" element={<Order/>}/>
     <Route path="/order-success" element={<OrderSucess />}/>
     <Route path="/category" element={<Product/>}/>
     <Route path="/cart" element={<Cart/>}/>
     <Route path="/about" element={<About/>}/>
    
     <Route path="/watchlist" element={<WatchList/>}/>


   </Routes>
   
   </WatchListProvider>
    </CartProvider>
    </>
  )
}


export default App
