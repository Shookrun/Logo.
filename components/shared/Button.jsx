import React from "react";

const Button = ({text,className}) => {
  return (
    <button className={`rounded-2xl ${className} py-4 px-6 `}>{text}</button>
  );
};

export default Button;
