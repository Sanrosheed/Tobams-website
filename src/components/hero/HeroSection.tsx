"use client";

import React from "react";
import Link from "next/link";

const HeroSection: React.FC = () => {
  return (
    <section className="text-white bg-cover bg-center bg-[linear-gradient(to_bottom,rgba(0,0,0,0.7),rgba(0,0,0,0.4)),url('/hero.jpg')]">
      <div className="mx-auto w-screen py-24">
        <div className="mx-auto px-4 md:px-32 text-center">
          <button className="py-2 px-6 bg-[#FFFFFF1A] rounded-full mb-4">
            What we do
          </button>
          <h1 className="text-4xl font-bold">Training and Development</h1>

          <p className="mt-4 text-base sm:text-lg/relaxed">
            Our comprehensive range of programs and resources is designed to
            enhance skills, broaden knowledge, and propel careers forward in
            today ever-evolving landscape.
          </p>

          <div className="mt-4 flex justify-center gap-4 sm:mt-6">
            <Link
              href="#"
              className="inline-block rounded-lg bg-primary px-5 py-3 font-medium text-white shadow-sm"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
