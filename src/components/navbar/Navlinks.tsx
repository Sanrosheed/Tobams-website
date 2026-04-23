"use client";

import Link from "next/link";
import { NavItem } from "./types";
import { IoIosArrowDown } from "react-icons/io";

interface Props {
  items: NavItem[];
}

export default function NavLinks({ items }: Props) {
  return (
    <nav className="my-4">
      <ul className="hidden lg:flex justify-center items-center gap-10">
        {items.map((item) => (
          <li
            key={item.label}
            className="relative group hover:text-primary hover:border-b-2 border-primary"
          >
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span className="cursor-pointer flex items-center gap-3">
                {item.label} <IoIosArrowDown />
              </span>
            )}

            {/* Dropdown list */}
            {item.children && (
              <ul className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-md p-2">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <Link href={child.href!}>{child.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
