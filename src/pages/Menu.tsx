import React from "react";
import { Link } from "react-router-dom";

const MenuPage:React.FC = () => {
  return (
    <div>
      <div className="text-white w-4/5 flex flex-col gap-5 my-10 mx-auto justify-center">
        <Link to="/" className="text-xl tracking-[4px] font-medium bg-white text-black p-3 no-underline border-b-5 border-red-700">
          Movies
        </Link>
        <Link to="/about" className="text-xl tracking-[4px] font-medium bg-white text-black p-3 no-underline border-b-5 border-red-700">
          About Us
        </Link>
        <Link to="/contact" className="text-xl tracking-[4px] font-medium bg-white text-black p-3 no-underline border-b-5 border-red-700">
          Contact Us
        </Link>
      </div>
    </div>
  );
};

export default MenuPage;