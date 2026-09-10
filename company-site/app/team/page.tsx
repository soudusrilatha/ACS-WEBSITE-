"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TeamPage() {
  return (
    <div>
      <Navbar />

      <section className="pt-32 pb-24 px-6 bg-black text-white">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold">
              Our Team
            </h1>

            <p className="mt-4 text-gray-400">
              Driven by innovation, powered by expertise.
            </p>
          </div>

          {/* 🔥 CEO SECTION */}
          <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">

            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src="/img/team1.jpg" // replace with actual CEO image
                alt="CEO"
                className="w-72 h-72 object-cover rounded-2xl shadow-xl"
              />
            </div>

            {/* CONTENT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Our Leadership
              </h2>

              <p className="mt-4 text-gray-400 leading-relaxed">
                At the helm of Avniya Cloud Solutions is a vision-driven leadership 
                committed to building scalable, secure, and innovative digital solutions. 
                With deep expertise in cloud technologies, AI, and enterprise systems, 
                our leadership ensures that every solution we deliver creates real 
                business impact.
              </p>

              <p className="mt-4 text-gray-500 text-sm">
                Founder & CEO
              </p>
            </div>

          </div>

          {/* 🔥 TEAM OVERVIEW */}
          <div className="mt-24">

            <h2 className="text-3xl font-bold text-center">
              Our Expertise
            </h2>

            <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
              Our strength lies in a diverse team of experts working together 
              to deliver end-to-end digital solutions.
            </p>

            {/* GIF SECTION */}
            <div className="mt-10 flex justify-center">
              <img
                src="/img/work-team.gif" // replace with your gif path
                alt="Team working animation"
                className="w-full max-w-sm md:max-w-xs  lg:max-w-xs rounded-xs shadow-lg opacity-90"
              />
            </div>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {[
                {
                  title: "Developers",
                  desc: "Building scalable web, mobile, and enterprise applications using modern technologies.",
                },
                {
                  title: "Designers",
                  desc: "Crafting intuitive, user-friendly interfaces with a focus on experience and usability.",
                },
                {
                  title: "Cloud Engineers",
                  desc: "Designing secure and high-performance cloud infrastructure for modern businesses.",
                },
                {
                  title: "QA & Testing",
                  desc: "Ensuring reliability, performance, and quality across all delivered solutions.",
                },
              ].map((team, i) => (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 
                             hover:border-blue-500/40 transition"
                >
                  <h3 className="text-lg font-semibold mb-2">
                    {team.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed">
                    {team.desc}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}