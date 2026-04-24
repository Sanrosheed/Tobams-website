"use client";

import Image from "next/image";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";

const LearningSection: React.FC = () => {
  return (
    <section className="w-full bg-secondary py-16 my-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full overflow-hidden">
            <Image
              src="/learning.jpg"
              alt="Learning Management"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary mb-6">
            Learning Management System
          </h2>

          <div className="bg-secondary p-6 rounded-lg text-sm leading-relaxed text-header-text">
            <p>
              TG Academy is a hub of knowledge and skill-building resources
              designed to empower tech talents on their learning journey. From
              technical courses covering the latest programming languages and
              development frameworks to soft skills training in leadership,
              effective communication and project management, TG Academy offers
              a wide range of courses to cater to diverse learning needs. With
              accessible and interactive learning materials, individuals can
              enhance their skills and stay ahead in today competitive tech
              landscape.
            </p>

            <p className="mt-4 font-semibold text-primary">
              Some of our courses include:
            </p>

            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 list-disc list-inside">
              <li>Business Analysis</li>
              <li>Design Thinking</li>
              <li>Effective Communication</li>
              <li>Entrepreneurship</li>
              <li>Career Development</li>
              <li>Business Model</li>
            </ul>
          </div>

          {/* Button */}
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
    </section>
  );
};

export default LearningSection;
