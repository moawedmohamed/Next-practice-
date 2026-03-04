"use client";
import Link from "next/link";
import Navbar from "../Navbar/Navbar";
import { IoMenu } from "react-icons/io5";
import { useState } from "react";
import { MdClose } from "react-icons/md";
const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <header className="sticky  w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 gap-8">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-row justify-between items-center ">
          <Link href={"/"}>
            <span>LOGO</span>
          </Link>
          <Navbar />
          <button
            className="md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <MdClose className="w-6 h-6" />
            ) : (
              <IoMenu className="w-6 h-6" />
            )}
          </button>

          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-400 text-white rounded-md">
              <Link href={"/login"}>login</Link>
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-400 text-white rounded-md">
              <Link href={"/register"}>register</Link>
            </button>
          </div>
        </div>
        {isOpen && (
          <nav className="md:hidden flex flex-col items-center justify-center space-x-3 mt-4 pb-4">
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
        )}
      </div>
    </header>
  );
};

export default Header;
