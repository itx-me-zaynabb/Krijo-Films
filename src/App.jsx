import React from "react";
import { FaSearch, FaBell } from "react-icons/fa";

export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-black/80 backdrop-blur-sm text-white">
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          {/* Non-interactive, smaller, animated logo */}
          <img
            src="/images/logo.png"
            alt="Logo"
            className="h-8 w-8 animate-pulse transition-transform hover:scale-110"
          />
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          <li className="hover:text-red-500 transition-colors">
            <a href="#home">Home</a>
          </li>
          <li className="hover:text-red-500 transition-colors">
            <a href="#featured">Featured</a>
          </li>
          <li className="hover:text-red-500 transition-colors">
            <a href="#genre">Genre</a>
          </li>
          <li className="hover:text-red-500 transition-colors">
            <a href="#new">New Releases</a>
          </li>
          <li className="hover:text-red-500 transition-colors">
            <a href="#coming">Coming Soon</a>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-5">
          <FaSearch
            className="text-white hover:text-red-500 transition-colors"
            size={18}
          />
          <FaBell
            className="text-white hover:text-red-500 transition-colors"
            size={18}
          />
          <button className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full text-sm font-semibold">
            SIGN IN
          </button>
        </div>
      </nav>
    </header>
  );
}
