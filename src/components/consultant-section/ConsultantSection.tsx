"use client";

import { MdArrowOutward } from "react-icons/md";

const items = [
  {
    title: "Expert-Led Learning",
    desc: "Gain insight from seasoned professionals in the field as they mentor you through the subtleties of business analysis.",
  },
  {
    title: "Interactive Workshops",
    desc: "Engage in hands-on workshops designed to enhance your training capabilities and provide practical insights.",
  },
  {
    title: "Comprehensive Curriculum",
    desc: "Access a robust curriculum that covers fundamental principles and advanced methodologies, ensuring a well-rounded understanding.",
  },
  {
    title: "Global Recognition",
    desc: "You will attain a globally recognized certification, opening doors to new career opportunities and industry recognition.",
  },
];

export default function ConsultantSection() {
  return (
    <section className="w-full flex justify-center py-12 bg-secondary">
      <div className="max-w-6xl w-full px-6">
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-2">
          Training The Consultant
        </h2>
        <p className="text-sm text-primary font-medium mb-4">
          Maximise Your Potential as a Certified Trainer:
        </p>

        <p className="text-sm text-header-text leading-relaxed mb-8 max-w-4xl">
          With the help of our Training Consultants program, take a
          revolutionary step toward becoming a distinguished certified training
          consultant. Learn from professionals in the field, immerse yourself in
          a thorough curriculum, and hone your training methods through
          interactive workshops. Participating in our program will enable you to
          gain expertise in diverse courses while also developing the abilities
          to mentor and encourage others in their career advancement.
        </p>

        {/* Card */}
        <div className="bg-primary text-white rounded-xl p-6 md:p-8 mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            {items.map((item, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <button className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-lg hover:opacity-90 transition">
          Learn More <MdArrowOutward size={16} />
        </button>
      </div>
    </section>
  );
}
