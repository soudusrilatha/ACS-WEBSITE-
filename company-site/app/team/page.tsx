"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Code, Palette, Cloud, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";

export default function TeamPage() {
  const teamRoles = [
    {
      title: "Developers",
      desc: "Building scalable web, mobile, and enterprise applications using modern frameworks and clean architecture.",
      icon: Code,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Designers",
      desc: "Crafting intuitive, user-friendly interfaces with a laser focus on user experience, design systems, and usability.",
      icon: Palette,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Cloud Engineers",
      desc: "Architecting secure, fault-tolerant, and high-performance cloud infrastructure across AWS, Azure, and GCP.",
      icon: Cloud,
      color: "bg-sky-50 text-sky-600",
    },
    {
      title: "QA & Testing",
      desc: "Ensuring uncompromising reliability, peak performance, and end-to-end quality across every solution.",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-black">
      <Navbar />

      <section className="pt-20 pb-20 px-6 bg-neutral-100 text-black">
        <div className="max-w-7xl mx-auto my-20">

          {/* HEADER */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-4">
              ✦ People Behind Avniya
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Our Team
            </h1>

            <p className="mt-4 text-gray-600 leading-relaxed text-base md:text-lg">
              Driven by innovation, powered by expertise. Meet the dedicated technologists, engineers, and visionaries shaping future-ready digital experiences.
            </p>
          </div>

          {/* LEADERSHIP SECTION */}
          <div className="mt-20 grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-3xl shadow-md border border-gray-100">
            {/* IMAGE */}
            <div className="flex justify-center relative">
              <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-3xl -z-10"></div>
              <img
                src="/img/team1.jpg"
                alt="Leadership"
                className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl border border-gray-100"
              />
            </div>

            {/* CONTENT */}
            <div>
              <div className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
                Executive Leadership
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Leadership with Vision
              </h2>

              <p className="mt-4 text-gray-600 leading-relaxed">
                At the helm of Avniya Cloud Solutions is a vision-driven leadership 
                committed to building scalable, secure, and innovative digital solutions. 
                With deep expertise in cloud technologies, AI, and enterprise systems, 
                our leadership ensures that every solution we deliver creates real, 
                measurable business impact.
              </p>

              <div className="mt-6 flex flex-wrap gap-8 pt-6 border-t border-gray-100">
                <div>
                  <div className="text-2xl font-bold text-gray-900">10+</div>
                  <div className="text-xs text-gray-500 font-medium">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-xs text-gray-500 font-medium">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">100%</div>
                  <div className="text-xs text-gray-500 font-medium">Client Commitment</div>
                </div>
              </div>
            </div>
          </div>

          {/* TEAM OVERVIEW & EXPERTISE */}
          <div className="mt-28">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Expertise
              </h2>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Our strength lies in a collaborative multidisciplinary team working in harmony to deliver complete, enterprise-grade digital systems.
              </p>
            </div>

            {/* TEAM ANIMATION / GIF */}
            <div className="mt-10 flex justify-center">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200">
                <img
                  src="/img/work-team.gif"
                  alt="Team working animation"
                  className="w-full max-w-xs rounded-xl"
                />
              </div>
            </div>

            {/* ROLES GRID */}
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamRoles.map((team, i) => {
                const Icon = team.icon;

                return (
                  <motion.div
                    key={i}
                    whileHover={{ y: -8 }}
                    className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300 cursor-pointer group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>

                    <div className={`relative mb-4 inline-flex p-3 rounded-xl ${team.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="relative text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                      {team.title}
                    </h3>

                    <p className="relative text-sm text-gray-600 leading-relaxed">
                      {team.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* CULTURE & VALUES (Matching About Page Style) */}
          <div className="mt-28 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Collaborative Culture",
                text: "We foster an open environment where cross-functional ideas and engineering excellence thrive together.",
              },
              {
                title: "Continuous Learning",
                text: "Our engineers and designers continuously adopt the latest frameworks, AI tools, and cloud best practices.",
              },
              {
                title: "Client-Centric Mindset",
                text: "We treat your business goals as our own, delivering robust solutions with long-term reliability.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition duration-300 border border-gray-100 cursor-pointer"
                whileHover={{ y: -8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 hover:opacity-100 transition"></div>

                <h4 className="relative text-xl font-semibold mb-3 text-gray-900">
                  {item.title}
                </h4>

                <p className="relative text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* JOIN TEAM CTA */}
          <div className="mt-28 p-10 md:p-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-black/10 blur-2xl pointer-events-none"></div>

            <h3 className="relative text-3xl md:text-4xl font-bold mb-4">
              Want to Build the Future with Us? 🚀
            </h3>

            <p className="relative mt-2 text-white/90 max-w-2xl mx-auto text-lg leading-relaxed">
              We are constantly seeking ambitious developers, cloud architects, and designers to join our growing family.
            </p>

            <Link
              href="/careers"
              className="relative inline-block mt-8 bg-white text-blue-600 hover:bg-neutral-100 px-8 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
            >
              Explore Open Positions
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}