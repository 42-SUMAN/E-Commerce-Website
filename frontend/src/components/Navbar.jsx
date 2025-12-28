import React, { useState } from 'react'
import Logo from "../assets/Quickzy.png";
import { Link } from "react-router-dom"
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaRegUserCircle,
  FaHome,
  FaSearch,

} from "react-icons/fa";
import { MdContactSupport } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import Login from '../pages/Login';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="bg-gradient-to-r from-green-100 via-white to-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div>
              <img src={Logo} alt="Logo" className="h-24 w-auto" />
            </div>

            {/* 🔍 Search Bar */}
            <div className="flex-1 mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for fruits, snacks and more"
                  className="w-full bg-gray-100 rounded-full ps-4 pe-10 py-2 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-green-500"

                  readOnly
                />
                <FaSearch className="absolute right-3 top-3  text-gray-500 text-sm" />
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 items-center">
              <Link to={"/"} className="text-gray-700 hover:text-green-600">
                <FaHome className="text-xl" />
              </Link>
              <Link to={"/cart"} className="text-gray-700 hover:text-green-600">
                <FaShoppingCart className="text-xl" />
              </Link>
              <Link
                to={"/contact"}
                className="flex items-center gap-1 text-gray-700 hover:text-green-600"
              >
                <MdContactSupport className="text-xl" />
              </Link>
              <Link to={"/login"} className="text-gray-700 hover:text-green-600">
                <FaRegUserCircle className="text-xl" />
              </Link>

            </div>

            {/* Mobile toggle */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu}>
                {isOpen ? <FaTimes /> : <GiHamburgerMenu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu (outside nav) */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 space-y-2 shadow-md mt-16 fixed top-0 left-0 right-0 z-40">
          <Link to={"/"} className="block text-gray-700 hover:text-green-600">Home</Link>
          <Link to={"/cart"} className="block text-gray-700 hover:text-green-600">Cart</Link>
          <Link to={"/login"} className="block text-gray-700 hover:text-green-600">User</Link>
        </div>
      )}
    </>
  )
}

export default Navbar
