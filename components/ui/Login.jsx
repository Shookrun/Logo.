import { IoMdClose } from "react-icons/io";
import Button from "../shared/Button";
import { useState } from "react";

const Login = () => {
  const [close, setClose] = useState(true);

  if (close == false) {
    document.body.style.overflow = "auto";
  }
  return (
    <>
      {close ? (
        <div className="bg-black/50 h-[100vh] rounded-2xl z-10  absolute inset-0">
          <div className="absolute bg-white flex z-50 shadow-[0px_0px_39px_19px_rgba(0,_0,_0,_0.1)] p-10  flex-col gap-10 rounded-2xl text-xl top-40 right-120">
            <IoMdClose
              onClick={() => setClose(!close)}
              className="absolute cursor-pointer top-6 right-5 text-2xl"
            />
            <label className="flex flex-col">
              Login
              <input type="text" className="border rounded-lg outline px-2" />
            </label>
            <label className="flex flex-col">
              Password
              <input type="text" className="border rounded-lg outline px-2" />
            </label>

            <div className="flex items-center justify-between ">
              <Button className={"bg-amber-500 "} text={"Login"} />
              <Button className={"bg-amber-500 "} text={"Register"} />
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Login;
