import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="hidden md:flex items-center space-x-5">
        <Link
          className="text-gray-700 hover:text-blue-400 transition-colors capitalize"
          href={"/about"}
        >
          about
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-400 transition-colors capitalize"
          href={"/about"}
        >
          AboutPage
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-400 transition-colors capitalize"
          href={"/products"}
        >
          products
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-400 transition-colors capitalize"
          href={"/products/search"}
        >
          search
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
