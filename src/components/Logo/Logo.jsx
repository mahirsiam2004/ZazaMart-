import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center justify-center ">
      <img className="w-20 h-20" src="/logo.png" alt="" />
      <h2 className="font-bold">Zaza<span className="text-primary">Mart</span></h2>
    </div>
  );
};

export default Logo;
