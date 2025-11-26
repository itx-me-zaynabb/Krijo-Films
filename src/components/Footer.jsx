import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaImdb,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-10 flex flex-col items-center">
      {/* Logo */}
      <img className="h-10 mb-4" src="/images/Frame-1.png" alt="Krijo Logo" />

      {/* Navigation */}
      <ul className="flex flex-wrap justify-center gap-6 mb-6 text-lg font-medium">
        {[
          "Home",
          "About Us",
          "Featured Movies",
          "New Releases",
          "Contact Us",
        ].map((item, index) => (
          <li
            key={index}
            className="hover:text-red-500 transition-colors duration-300"
          >
            <a href={`#${item.toLowerCase().replace(/\s/g, "")}`}>{item}</a>
          </li>
        ))}
      </ul>

      {/* Description */}
      <p className="text-gray-300 text-center max-w-xl mb-6">
        Experience the best of Albanian cinema with Krijo Films. Watch exclusive
        movies, discover new releases, and enjoy premium content anytime,
        anywhere.
      </p>

      {/* Contact Info */}
      <div className="flex flex-col items-center gap-3 mb-6 text-gray-300">
        <div className="flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:text-red-500 hover:scale-105">
          <FaEnvelope className="text-red-500" /> Krijofilms@gmail.com
        </div>
        <div className="flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:text-red-500 hover:scale-105">
          <FaPhoneAlt className="text-red-500" /> +355 692 451 599
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <FaClock /> Available: 09-18 Central European Time
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex gap-4 mb-6 text-white">
        {[FaFacebookF, FaInstagram, FaYoutube, FaImdb].map((Icon, index) => (
          <a
            key={index}
            href="#"
            className="transition-transform transition-colors duration-300 hover:text-red-500 hover:scale-125 hover:rotate-6"
          >
            <Icon />
          </a>
        ))}
      </div>

      {/* Footer Bottom */}
      <p className="text-gray-500 text-sm border-t border-gray-800 pt-4 text-center w-full">
        © 2025 Krijo Films. Të gjitha të drejtat e rezervuara. |{" "}
        <a
          href="#"
          className="hover:text-red-500 transition-colors duration-300"
        >
          Privacy Policy
        </a>{" "}
        |{" "}
        <a
          href="#"
          className="hover:text-red-500 transition-colors duration-300"
        >
          Terms of Service
        </a>
      </p>
    </footer>
  );
};

export default Footer;
