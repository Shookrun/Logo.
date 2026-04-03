import axios from "axios";
import { useEffect, useState } from "react";
import Button from "../shared/Button"
// useState,useEffect
const Products = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios("https://api.escuelajs.co/api/v1/products").then((bizeGelenMelumat) =>
      setData(bizeGelenMelumat.data),
    );
  }, []);
  console.log(data);

  return (
    <div className="container max-w-7xl m-auto mt-10">
      <h1 className="text-4xl pb-5 font-bold">Products</h1>
      <hr />

      <div className="flex items-center mt-10  gap-10 flex-wrap">
       {
        data.slice(0,50).map(({title,price,description,images})=>(
           <div className="w-[30%] h-[800px] border p-6 rounded-2xl flex flex-col items-start gap-3 cursor-pointer transition-all duration-300 group hover:shadow-[0px_0px_39px_19px_rgba(0,_0,_0,_0.1)]">
          <img src={images[0]} className="rounded-2xl transition-all duration-300 group-hover:scale-105" alt="" />
          <h2 className="text-2xl mt-3">{title}</h2>
          <p>
            {description}
          </p>
          <p className="text-2xl font-bold">Qiymət: {price} AZN</p>
          <Button className={"bg-blue-800 text-white"} text={"Add to cart"}/>
        </div>
        ))
       }
      </div>
    </div>
  );
};

export default Products;
