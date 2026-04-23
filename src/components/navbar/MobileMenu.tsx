"use client";

import Link from "next/link";
import { NavItem } from "./types";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";

interface Props {
  items: NavItem[];
  isOpen: boolean;
}

export default function MobileMenu({ items, isOpen }: Props) {
  return (
    <div
      className={`fixed top-0 left-0 w-full h-screen bg-white z-40 transform transition-transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <ul className="flex flex-col gap-6 p-6 mt-16">
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ul>

      {/* Buttons */}
      <div className="p-6 flex flex-col gap-4">
        {/* Buttons */}

        <button className="bg-primary text-white justify-center flex items-center gap-2 px-4 py-2 rounded">
          <Image src="/user-logo.png" alt="User logo" width={23} height={23} />
          Account
          <IoIosArrowDown />
        </button>
        <button className="bg-custom-red text-white px-4 py-2 rounded">
          Take Assessment
        </button>
      </div>
    </div>
  );
}
