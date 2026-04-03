import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "../components/pages/Home"
import Navbar from "../components/layout/Navbar"
import About from "../components/pages/About"
import Contact from "../components/pages/Contact"
import Gallery from "../components/pages/Gallery"
import Products from "../components/pages/Products"
import Footer from "../components/layout/Footer"
function App() {

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/gallery" element={<Gallery/>} />
      <Route path="/Products" element={<Products/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
