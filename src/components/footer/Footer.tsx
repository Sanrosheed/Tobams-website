import React from "react";
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import Image from "next/image";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#11040E] text-white">
      {/* Get in Touch */}
      <div className="bg-[#1D0617] border-b border-[#C4C4C4] px-6 md:px-16 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm mb-2">
            Ready to be a part of something extraordinary?
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold">
            Let’s work together to create a difference
          </h2>
        </div>
        <button className="bg-primary px-6 py-3 rounded-lg">
          Get In Touch
        </button>
      </div>

      {/* Main Footer */}
      <div className="px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <div className="mb-4">
            <Image
              src="/tobams-logo.png"
              alt="Tobams logo"
              width={150}
              height={150}
            />
          </div>
          <p className="text-sm leading-relaxed">
            Tobams Group is an innovative consultancy firm reshaping the future
            of tech talent development in Africa, specializing in talent
            acquisition, internships, and skill development with a global
            perspective.
          </p>
          <div className="flex gap-4 mt-4">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              in
            </div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              ig
            </div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              x
            </div>
          </div>
        </div>

        {/* What We Do */}
        <div>
          <h4 className="font-semibold mb-4">What We Do</h4>
          <ul className="space-y-2 text-sm">
            <li>Sustainability Services</li>
            <li>Strategy Planning and Implementation</li>
            <li>Tech Talent Solutions</li>
            <li>Training and Development</li>
            <li>IT Consulting Services</li>
            <li>Social Impact</li>
            <li>Talent Recruitment</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Jobs</li>
            <li>Projects</li>
            <li>Our Founder</li>
            <li>Business Model</li>
            <li>The Team</li>
            <li>Contact Us</li>
            <li>Blog</li>
            <li>FAQs</li>
            <li>Testimonials</li>
          </ul>
        </div>

        {/* Solution */}
        <div>
          <h4 className="font-semibold mb-4">Solution</h4>
          <ul className="space-y-2 text-sm">
            <li>Tobams Group Academy</li>
            <li>Help a Tech Talent</li>
            <li>Campus Ambassadors Program</li>
            <li>Join Our Platform</li>
            <li>Pricing</li>
            <li>Book a Consultation</li>
            <li>Join Our Slack Community</li>
          </ul>
        </div>
      </div>

      {/* Offices + Contact */}
      <div className="bg-[#FFFFFF0F] mb-8 mx-4 md:mx-10 px-6 md:px-16 py-10 rounded-lg grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h5 className="text-white font-semibold mb-2">Registered Offices</h5>
          <p className="text-custom-red">United Kingdom</p>
          <p>07451196 (Registered by Company House)</p>
          <p>
            Vine Cottages, 215 North Street, Romford, Essex, United Kingdom, RM1
            4QA
          </p>
        </div>

        <div>
          <p className="text-custom-red">Nigeria</p>
          <p>RC 1048722 (Registered by the Corporate Affairs Commission)</p>
          <p>4, Muaz Close, Angwar-Rimi</p>
        </div>

        <div>
          <h5 className="text-white font-semibold mb-2">Contact Information</h5>
          <div className="flex items-center gap-2 text-custom-red">
            <IoMdMail size={16} />
            <span className="text-white">theteam@tobamsgroup.com</span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-custom-red">
            <FaPhoneAlt size={16} />
            <span className="text-white">+447886600748</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-6 md:px-16 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/60">
        <p>Copyright © Tobams Group, {currentYear}. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white cursor-pointer">
            Terms and Conditions
          </span>
          <span className="hover:text-white cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-white cursor-pointer">
            Cookies Policy
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
