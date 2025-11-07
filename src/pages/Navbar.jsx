import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional: install `lucide-react` for icons (npm install lucide-react)

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-transparent shadow-transparent">
      {/* Logo */}
      <h1 className="font-bold text-xl text-black">WeBlogs</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-black font-semibold">
        <li className="hover:text-blue-600 cursor-pointer">
          <Link to="/">Home</Link>
        </li>
        <li className="hover:text-blue-600 cursor-pointer">
          <Link to="/BlogSection">Blogs</Link>
        </li>
        <li className="hover:text-blue-600 cursor-pointer">
          <Link to="/Contact">Contact</Link>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-black"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white text-black flex flex-col items-center gap-6 py-6 shadow-md md:hidden font-semibold">
          <li onClick={() => setMenuOpen(false)} className="hover:text-blue-600">
            <Link to="/">Home</Link>
          </li>
          <li onClick={() => setMenuOpen(false)} className="hover:text-blue-600">
            <Link to="/BlogSection">Blogs</Link>
          </li>
          <li onClick={() => setMenuOpen(false)} className="hover:text-blue-600">
            <Link to="/Contact">Contact</Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
