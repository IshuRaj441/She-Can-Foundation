"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-coral-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">S</span>
            </div>
            <span className="font-serif font-bold text-xl text-gray-900">
              She Can Foundation
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/#about"
              className="text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className="text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              Admin
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-gray-200 animate-slide-down">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block text-gray-700 hover:text-purple-600 transition-colors duration-200 py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/#about"
              className="block text-gray-700 hover:text-purple-600 transition-colors duration-200 py-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="block text-gray-700 hover:text-purple-600 transition-colors duration-200 py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className="block text-gray-700 hover:text-purple-600 transition-colors duration-200 py-2"
              onClick={() => setIsOpen(false)}
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
