"use client";

import { useState } from "react";
import NavLinks from "./Navlinks";
import MobileMenu from "./MobileMenu";
import { navItems } from "./navData";
import { GiHamburgerMenu } from "react-icons/gi";
import { HiX } from "react-icons/hi";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      <div className="border-light border-b flex items-center justify-between py-2 px-12">
        {/* Logo */}
        <div className="">
          <Image
            src="/tobams-logo.png"
            alt="Tobams logo"
            width={150}
            height={150}
          />
        </div>

        {/* Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="bg-primary text-white flex items-center gap-2 px-4 py-2 rounded">
            <Image
              src="/user-logo.png"
              alt="User logo"
              width={23}
              height={23}
            />
            Account
            <IoIosArrowDown />
          </button>
          <button className="bg-custom-red text-white px-4 py-2 rounded">
            Take Assessment
          </button>
        </div>

        {/* Hamburger for mobile */}
        <button
          className="lg:hidden z-50 cursor-pointer text-white p-2 rounded-lg bg-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Nav menu links */}
      <NavLinks items={navItems} />

      {/* Mobile Menu */}
      <MobileMenu items={navItems} isOpen={isOpen} />
    </header>
  );
}
