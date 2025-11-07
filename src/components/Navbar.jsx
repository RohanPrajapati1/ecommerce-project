import React from "react";
import { Link, NavLink } from "react-router";
import { MapPin, ShoppingCart } from "lucide-react";
import { FaCaretDown } from "react-icons/fa";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

const Navbar = ( {location }) => {
  return (
    <nav className="bg-white shadow-2xs py-3">
      <div className="max-w-6xl flex justify-around items-center mx-auto">
        {/* Logo section */}
        <div className="flex gap-7 items-center">
          <Link to="/">
            <h1 className="font-bold text-3xl">
              <span className="text-red-400 font-serif">Z</span>aptro
            </h1>
          </Link>
          <div className="flex gap-1 cursor-pointer text-gray items-center">
            <MapPin className="text-red-500" />
            <span className="font-semibold">
              {location ? <div className="-space-y-2">
                <p>{location.county} </p>
                <p>{location.state} </p>
                </div> : "Add location"}
            </span>
            <FaCaretDown />
          </div>
        </div>

        {/* menu section */}
        <div className="flex items-center gap-8 font-medium text-gray-600">
          {/* <Link to="/">Home</Link> */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "border-b-2 transition-all border-red-600" : ""
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "border-b-2 transition-all border-red-600" : ""
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "border-b-2 transition-all border-red-600" : ""
            }
          >
            Contact
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "border-b-2 transition-all border-red-600" : ""
            }
          >
            Products
          </NavLink>
          <Link to="/cart" className="relative">
            <ShoppingCart className="w-7 h-8" />
            <span className="px-2 rounded-full bg-red-500 text-white absolute -top-2 -right-3  ">
              0
            </span>
          </Link>
          <SignedOut>
            <SignInButton className='bg-red-500 rounded-md text-white px-3 py-1' />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
