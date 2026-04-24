"use client";

import Image from "next/image";
import Link from "next/link";
import { HiLightningBolt } from "react-icons/hi";
import { MdArrowOutward } from "react-icons/md";

const features = [
  "Strategic Career Guidance",
  "Leadership Development",
  "CV Development",
  "Sustainability Leadership",
  "Communication Skills",
  "Business Model",
];

export default function TransformationSection() {
  return (
    <section className="w-full flex justify-center py-10">
      <div className="bg-[#EF435333] rounded-2xl p-8 max-w-6xl w-full">
        <div>
          <p className="text-sm text-[#1671D9] italic mb-2">
            Learning With Our CEO:
          </p>

          <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4">
            Transformation Hub With Jite Newton
          </h2>

          <p className="text-sm text-header-text leading-relaxed mb-6">
            Transformation Hub with Jite Newton is a flagship webinar series
            curated by the CEO, Dr. Jite Newton. Designed to elevate career
            trajectories and leadership capabilities, this exclusive event
            offers invaluable insights and strategies for personal and
            professional growth. Whether you are seeking to advance your career
            or enhance your leadership skills, the Transformation Hub provides a
            transformative learning experience to unlock your full potential and
            drive success in your endeavours.
          </p>

          <div className="grid md:grid-cols-2 gap-2">
            <div className="rounded-xl">
              <Image
                src="/transformation.jpg"
                alt="Transformation Hub"
                width={500}
                height={300}
                className="h-auto object-cover"
              />
            </div>

            <div className="bg-[#FFFFFF4D] rounded-xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white rounded-lg px-4 py-4 shadow-sm"
                  >
                    <span className="text-primary-darker">
                      <HiLightningBolt />
                    </span>
                    <span className="text-sm font-medium text-header-text">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-md font-medium"
                >
                  Learn More <MdArrowOutward className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
