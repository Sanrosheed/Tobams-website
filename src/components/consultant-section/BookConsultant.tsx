"use client";

export default function BookConsultant() {
  return (
    <section className="flex justify-center my-8 w-full max-w-5xl mx-auto bg-primary text-white rounded-lg">
      <div className="p-6 md:px-8 flex justify-center">
        <div className="flex flex-col items-center">
          <p className="text-gray-200 leading-relaxed text-center">
            Want to accelerate professional growth and development at your
            organisation? <br /> See how we can help.
          </p>
          <button
            className="flex items-center gap-2 bg-white 
          text-primary mt-8 px-5 py-3 rounded-lg hover:opacity-90 transition"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
