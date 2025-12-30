import { useState } from "react";
import { MdMenu } from "react-icons/md";
const navLinks = [
  { name: "Home", path: "#home" },
  { name: "AI Types", path: "#types" },
  { name: "Benefits", path: "#benefits" },
  { name: "Contact", path: "#contact" },
];

function Navbar() {
  const [openMenuMobile, setOpenMenuMobile] = useState(false);
  return (
    <nav className="bg-white/60 fixed w-full backdrop-blur-md shadow-sm z-50">
      <div className="app-container flex justify-between items-center h-16">
        {/* Logo */}
        <span className="gradient-text text-2xl font-bold">AI Resolution</span>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className="nav-item">
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#" className="hidden md:block nav-btn">
          Get Started
        </a>
        {/* mobile menu button */}
        <button
          onClick={() => setOpenMenuMobile(!openMenuMobile)}
          className="md:hidden p-2 rounded-md bg-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
        >
          <MdMenu />
        </button>
      </div>
      {/* mobile menu */}
      {openMenuMobile && (
        <div className="md:hidden bg-white shadow-lg rounded-b-lg px-2 pt-2 space-y-1">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className="mobile-nav-item">
              {link.name}
            </a>
          ))}
          <a href="#" className="mobile-nav-btn">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
