"use client";

import { useState } from "react";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";
import { div } from "framer-motion/client";
import Navbar from "../components/Navbar";

export default function CareersPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

 const handleSubmit = async (e: any) => {
  e.preventDefault();
  setLoading(true);

  const formData = new FormData(e.target);

  try {
    const res = await fetch("/api/careers", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setSuccess(true);
    } else {
      alert("Failed to send application");
    }
  } catch (err) {
    alert("Error occurred");
  }

  setLoading(false);
};

  return (
    <div>
      <Navbar />

      <section className="pt-20  pb-20 px-6 bg-neutral-100 text-black">

        <div className="max-w-5xl mx-auto my-20">

          {/* HEADER */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold">
              Careers at <span className="text-blue-600">Avniya</span>
            </h1>

            <p className="mt-4 text-gray-600">
              Accelerate your career, collaborate and grow !
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="mt-10 bg-green-50 border border-green-200 
                            text-green-700 p-4 rounded-lg text-center">
              ✅ Your application has been submitted successfully!
            </div>
          )}

          {/* FORM */}
          {!success && (
            <form
              onSubmit={handleSubmit}
              className="mt-12 bg-white/80 backdrop-blur-md 
                        p-8 rounded-2xl shadow-xl border border-gray-200 space-y-6"
            >

              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Name" className="input-theme" required />
                <input type="tel" placeholder="Contact number" className="input-theme" required />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input type="email" placeholder="Email" className="input-theme" required />
                <input type="text" placeholder="Job title" className="input-theme" required />
              </div>

              <div>
                <label className="font-medium text-gray-700">
                  Apply For Which Post?
                </label>

                <div className="flex gap-6 mt-3">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" defaultChecked className="accent-blue-600" />
                    Internship
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" className="accent-blue-600" />
                    Full Time
                  </label>
                </div>
              </div>

              <input
                type="text"
                placeholder="Years of Experience"
                className="input-theme"
              />

              <textarea
                placeholder="Experience Details"
                rows={4}
                className="input-theme resize-none"
              />

              <input type="file" className="w-full border p-2 rounded-lg" />

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 
                          text-white py-3 rounded-lg font-medium 
                          hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>

            </form>
          )}
        </div>
      </section>

      <Footer />

    </div>
  );
}