import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div className="container max-w-7xl mt-25 flex p-4 rounded-tl-4xl rounded-tr-4xl flex-col gap-6 m-auto text-white bg-blue-950">
        <h2 className="text-2xl font-bold ">Logo.</h2>
    <hr />
        <div className="flex flex-col gap-3">
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/gallery"}>Gallery</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link to={"/products"}>Products</Link>
        </div>   
        <p>&#169; Since <span className="font-bold">2026</span> . Müəllif hüquqları qorunur</p>
    </div>
  )
}

export default Footer