"use client";

import { useState } from "react";
import Image from "next/image";
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from "react-icons/md";

interface Testimonial {
  name: string;
  role: string;
  image: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Aisha Yusuf",
    role: "Founder, CraftHub NG",
    image: "/aisha.png",
    content:
      "Working with Tobams Group on our website was a breeze. They understood our vision and transformed it into a beautiful online space. Highly recommend their Website Design service!",
  },
  {
    name: "John Davies",
    role: "Marketing Manager, E-Commerce Emporium",
    image: "/john.png",
    content:
      "Tobams Group's Digital Marketing strategies gave our brand the boost it needed. Simple yet powerful techniques that delivered tangible results. A pleasure to collaborate with!",
  },
  {
    name: "Chinonso Nwankwo",
    role: "HR Director, FutureTech Solutions",
    image: "/chinonso.png",
    content:
      "Tobams Group has been instrumental in our talent acquisition journey. Their Tech Talent Solution service consistently connects us with the right professionals. Reliable and straightforward.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="w-full py-12 flex justify-center bg-secondary">
      <div className="max-w-6xl w-full px-6">
        <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10">
          Testimonials
        </h2>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => {
              const active = i === index;
              return (
                <div
                  key={i}
                  className={`rounded-xl p-5 bg-white shadow-sm border-l-2 border-custom-red transition-all duration-300 ${
                    active ? "border-l-4" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-header-text">
                        {item.name}
                      </p>
                      <p className="text-xs text-custom-text">{item.role}</p>
                    </div>
                  </div>

                  <p className="text-sm text-header-text leading-relaxed">
                    {item.content}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-md text-custom-red font-semibold bg-[#F043541A] shadow hover:bg-gray-100"
            >
              <MdOutlineNavigateBefore size={24} />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-md text-custom-red font-semibold bg-[#F043541A] shadow hover:bg-gray-100"
            >
              <MdOutlineNavigateNext size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
