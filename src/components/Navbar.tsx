"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-800">
          MyMovieDiary
        </Link>

        {/* Links */}
        <div className="flex space-x-6">
          <Link
            href="/"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            Search
          </Link>
          <Link
            href="/watchlist"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            Wishlist
          </Link>
        </div>
      </div>
    </nav>
  );
}
