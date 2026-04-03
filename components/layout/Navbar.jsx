import { Link } from "react-router-dom"
import { LuShoppingCart } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { useState } from "react";
import Login from "../ui/Login";

const Navbar = () => {

  const [open,setOpen] = useState(false)
  console.log(open)

  if(open){
    document.body.style.overflow = "hidden"
  }
  else{
    document.body.style.overflow = "auto"
  }
  return (
    <div className="flex items-center bg-white  rounded-3xl mt-4 p-4 container max-w-7xl sticky top-0 border m-auto gap-10 justify-between">

    <Link to={"/"}><h1 className="text-3xl font-bold ">Logo.</h1></Link>

    <div className="flex items-center gap-10 ">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/gallery"}>Gallery</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/products"}>Products</Link>
    </div>
    <div className="flex items-center text-2xl gap-6">
      <FaRegUser className="cursor-pointer" onClick={()=>setOpen(!open)}/>
      <LuShoppingCart/>
    </div>

{
  open ? <Login/> :""
}
    </div>
  )
}

export default Navbar