"use client";

import Image from "next/image";
import { HiLightningBolt } from "react-icons/hi";

const benefits = [
  "Enhanced Leadership Skills",
  "Improved Employee Engagement",
  "Stronger Organisational Culture",
  "Sustainable Growth",
];

export default function ManagementSection() {
  return (
    <section className="bg-[#f5f3f4] py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="rounded-2xl bg-primary-darker p-6 md:p-8 lg:p-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative h-[420px] md:h-[600px] rounded-xl overflow-hidden">
              <Image
                src="/management-development.jpg"
                alt="Management Development Program"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="text-white">
              <h2 className="text-xl md:text-4xl font-semibold leading-tight mb-6">
                Management Development <br />
                Program
              </h2>

              <div className="space-y-6 text-sm md:text-base leading-8 text-white/90">
                <p>
                  Tobams Group offers a comprehensive Management Development
                  Program designed to equip corporate organisations with the
                  high-performing leaders they need to thrive.
                </p>

                <p>
                  Our program includes workshops, seminars, coaching sessions,
                  online courses, and experiential learning opportunities
                  designed to improve leadership, strategic thinking,
                  communication and other essential managerial competencies.
                </p>
              </div>

              <div className="space-y-4 mt-6">
                {benefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-md bg-primary-lighter px-4 py-3 text-sm md:text-base"
                  >
                    <span className="text-white text-lg">
                      <HiLightningBolt />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
