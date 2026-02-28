import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="mx-auto py-4 px-4 flex justify-between items-center border-b-2 border-red-700">
      <Link to="/" className="cursor-pointer text-white font-bold text-2xl p-2 no-underline hover:text-red-700 transition-colors">
        Movies
      </Link>

      <div className="flex gap-6">
        <Link to="/about" className="cursor-pointer text-white font-bold p-2 no-underline hover:text-red-700 transition-colors hidden sm:block">
          About
        </Link>
        <Link to="/contact" className="cursor-pointer text-white font-bold p-2 no-underline hover:text-red-700 transition-colors hidden sm:block">
          Contact Us
        </Link>
        <Link to="/menu" className="cursor-pointer text-white font-bold p-2 no-underline hover:text-red-700 transition-colors block sm:hidden">
          Menu
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;