import React, { useState } from "react";
import { Link } from "react-router-dom";

const Enternav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-wide text-yellow-400">
                ⚡ ElectricServe
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 text-sm font-medium">
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
              <Link to="/Service" className="hover:text-yellow-400 transition">
                Services
              </Link>
              <Link to="/About" className="hover:text-yellow-400 transition">
                About
              </Link>
              <Link to="/Blog" className="hover:text-yellow-400 transition">
                Blog
              </Link>
              <Link to="/Contact" className="hover:text-yellow-400 transition">
                Contact
              </Link>
              <Link
                to="/BookService"
                className="bg-yellow-400 text-black px-4 py-1 rounded hover:bg-yellow-300 transition"
              >
                Book Service
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="focus:outline-none"
              >
                {isOpen ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 space-y-2 bg-indigo-800">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block hover:text-yellow-400"
            >
              Home
            </Link>
            <Link
              to="/Service"
              onClick={() => setIsOpen(false)}
              className="block hover:text-yellow-400"
            >
              Services
            </Link>
            <Link
              to="/About"
              onClick={() => setIsOpen(false)}
              className="block hover:text-yellow-400"
            >
              About
            </Link>
            <Link
              to="/Blog"
              onClick={() => setIsOpen(false)}
              className="block hover:text-yellow-400"
            >
              Blog
            </Link>
            <Link
              to="/Contact"
              onClick={() => setIsOpen(false)}
              className="block hover:text-yellow-400"
            >
              Contact
            </Link>
            <Link
              to="/BookService"
              onClick={() => setIsOpen(false)}
              className="block bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-300"
            >
              Book Service
            </Link>
          </div>
        )}
      </header>
    </>
  );
};

export default Enternav;
