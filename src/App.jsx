import { BrowserRouter, Routes, Route } from "react-router-dom"
import RootLayOut from "./layout/RootLayOut"
import Home from "./page/Home"
import Products from "./page/Products"
import Contact from "./page/Contact"
import About from "./page/About"
import ProductDetail from "./page/ProductDetail"


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<RootLayOut/>}>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/products" element={<Products/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/product/:id" element={<ProductDetail/>}></Route>
      </Route> 
    </Routes>
    </BrowserRouter>
  )
}

export default App