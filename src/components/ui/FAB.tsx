import React from "react";
import { Link } from "react-router-dom";

const FAB: React.FC = () => {
    return (
        <Link
            to="/addmovie"
            className="fixed bottom-[30px] right-[30px] w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-50 overflow-hidden hover:shadow-2xl hover:bg-gray-100"
            aria-label="Add new movie"
        >
            <span className="text-black text-[40px] font-bold flex items-center justify-center h-full w-full">+</span>
        </Link>
    );
}

export default FAB;