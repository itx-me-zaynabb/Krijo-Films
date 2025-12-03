// src/components/Header.jsx
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="w-full fixed top-0 left-0 z-50 bg-black/80 backdrop-blur-sm text-white">
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
          <Link to="/">
            <img src="/images/logo.png" alt="Logo" className="h-10" />
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li className="hover:text-red-500">
              <a href="#home">Home</a>
            </li>
            <li className="hover:text-red-500">
              <a href="#featured">Featured</a>
            </li>
            <li className="hover:text-red-500">
              <a href="#genre">Genre</a>
            </li>
            <li className="hover:text-red-500">
              <a href="#new">New Releases</a>
            </li>
            <li className="hover:text-red-500">
              <a href="#coming">Coming Soon</a>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/signin")}
              className="px-4 py-2 rounded-full text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition"
            >
              SIGN IN
            </button>

            <button
              onClick={() => navigate("/signup")}
              className="px-4 py-2 rounded-full text-sm font-semibold bg-neutral-300 text-black hover:bg-gray-200 transition"
            >
              SIGN UP
            </button>

            <button
              className="md:hidden text-white"
              onClick={() => setOpen(true)}
            >
              <FaBars size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#111] w-64 p-6 rounded-lg relative text-white">
            <button
              className="absolute top-3 right-3"
              onClick={() => setOpen(false)}
            >
              <FaTimes size={20} />
            </button>
            <ul className="flex flex-col gap-4 text-lg text-center mt-6">
              <li>
                <a onClick={() => setOpen(false)} href="#home">
                  Home
                </a>
              </li>
              <li>
                <a onClick={() => setOpen(false)} href="#featured">
                  Featured
                </a>
              </li>
              <li>
                <a onClick={() => setOpen(false)} href="#genre">
                  Genre
                </a>
              </li>
              <li>
                <a onClick={() => setOpen(false)} href="#new">
                  New Releases
                </a>
              </li>
              <li>
                <a onClick={() => setOpen(false)} href="#coming">
                  Coming Soon
                </a>
              </li>

              <li className="pt-3">
                <button
                  onClick={() => {
                    setOpen(false);
                    navigate("/signin");
                  }}
                  className="w-full bg-red-600 py-2 rounded-full"
                >
                  Sign In
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setOpen(false);
                    navigate("/signup");
                  }}
                  className="w-full bg-neutral-300 py-2 rounded-full text-black"
                >
                  Sign Up
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="h-16"></div>
    </>
  );
}
