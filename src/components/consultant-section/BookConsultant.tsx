"use client";

export default function BookConsultant() {
  return (
    <div className="w-full flex justify-center my-8 p- max-w-7xl mx-auto">
      <div className="bg-primary text-white rounded-xl p-6 md:p-8 mb-6 flex justify-center">
        <div>
          <p className="text-sm text-gray-200 leading-relaxed">
            Want to accelerate professional growth and development at your
            organisation?See how we can help.
          </p>
          <button
            className="flex items-center gap-2 bg-white 
          text-primary
          px-5 py-3 rounded-lg hover:opacity-90 transition"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
