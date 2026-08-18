import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../data/navLinks";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const closeMenu = () => setIsOpen(false);

   return (
    <nav className="fixed top-0 left-0 z-50 w-full shadow-sm bg-white/90 backdrop-blur-md">
      <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">
        <Link to="/" className="text-xl font-bold text-gray-900">
          Eyuel<span className="text-blue-600">.</span>
        </Link>

        <ul className="hidden gap-8 font-medium text-gray-700 md:flex">
          {navLinks.map((link) =>
            isHome ? (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-blue-600">
                  {link.label}
                </a>
              </li>
            ) : (
              <li key={link.href}>
                <Link to={`/${link.href}`} className="transition-colors hover:text-blue-600">
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-900 transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-900 transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-900 transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-3/4 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-6 px-8 mt-24 text-lg font-medium text-gray-800">
          {navLinks.map((link) =>
            isHome ? (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} className="transition-colors hover:text-blue-600">
                  {link.label}
                </a>
              </li>
            ) : (
              <li key={link.href}>
                <Link to={`/${link.href}`} onClick={closeMenu} className="transition-colors hover:text-blue-600">
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>

      {isOpen && <div className="fixed inset-0 z-40 md:hidden bg-black/40" onClick={closeMenu} />}
    </nav>
  );
}