'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-black bg-opacity-30 backdrop-blur-lg border-b border-white border-opacity-20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex gap-1">
              <div className="w-8 h-8 bg-yellow-400 rounded-full shadow-lg"></div>
              <div className="w-8 h-8 bg-red-500 rounded-full shadow-lg"></div>
            </div>
            <span className="text-2xl md:text-3xl font-black text-white">
              4 IN A ROW
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg"
            >
              Home
            </a>
            <a
              href="#"
              className="text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg"
            >
              How to Play
            </a>
            <a
              href="#"
              className="text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg"
            >
              Leaderboard
            </a>
            <button className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-bold rounded-full hover:scale-105 transition-transform duration-200 shadow-lg">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-slideDown">
            <a
              href="#"
              className="block text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg py-2"
            >
              Home
            </a>
            <a
              href="#"
              className="block text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg py-2"
            >
              How to Play
            </a>
            <a
              href="#"
              className="block text-white hover:text-yellow-400 transition-colors duration-200 font-semibold text-lg py-2"
            >
              Leaderboard
            </a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-bold rounded-full hover:scale-105 transition-transform duration-200 shadow-lg">
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}