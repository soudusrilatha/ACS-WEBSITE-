"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { servicesData } from "../../lib/servicesData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";

export default function ServicesIndexPage() {
  const serviceKeys = Object.keys(servicesData);

  return (
    <div className="min-h-screen bg-neutral-100 text-black">
      <Navbar />

      <section className="pt-20 pb-20 px-6 bg-neutral-100 text-black">
        <div className="max-w-7xl mx-auto my-20">

          {/* HEADER */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-4">
              ✦ What We Deliver
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Our Services
            </h1>

            <p className="mt-4 text-gray-600 leading-relaxed text-base md:text-lg">
              We deliver end-to-end technology solutions designed to help businesses scale, adapt, and lead in a rapidly evolving digital landscape. Explore our comprehensive services built with performance, security, and innovation in mind.
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceKeys.map((key) => {
              const item = servicesData[key];

              return (
                <Link key={key} href={`/services/${key}`} className="flex">
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 border border-gray-100 overflow-hidden flex flex-col justify-between w-full group cursor-pointer"
                  >
                    <div>
                      {/* IMAGE */}
                      <div className="overflow-hidden h-48 w-full bg-gray-100 relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="p-6">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                          {item.tagline}
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition mb-3">
                          {item.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                          {item.description}
                        </p>

                        {/* HIGHLIGHTED FEATURES */}
                        <div className="space-y-2 border-t border-gray-100 pt-4">
                          {item.features.slice(0, 3).map((feat: string, idx: number) => (
                            <div key={idx} className="flex items-center text-xs text-gray-700 gap-2">
                              <span className="text-blue-600 font-bold">✓</span>
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* CARD FOOTER */}
                    <div className="p-6 pt-0">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:translate-x-1 transition">
                        Learn More <span>→</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* PROCESS / HOW WE WORK (Matching About page style) */}
          <div className="mt-28">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                How We Deliver Results
              </h2>
              <p className="mt-3 text-gray-600">
                A structured, transparent lifecycle tailored for agility and maximum impact.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "Step 01",
                  title: "Discover & Architect",
                  desc: "We analyze your existing workflows and define targeted digital strategies with proven architecture.",
                  img: "/img/process-1.jpg",
                },
                {
                  step: "Step 02",
                  title: "Engineer & Validate",
                  desc: "We build scalable, modular code backed by comprehensive automated testing and security audits.",
                  img: "/img/process-2.jpg",
                },
                {
                  step: "Step 03",
                  title: "Deploy & Scale",
                  desc: "We transition seamlessly to production with 24/7 reliability, cloud resilience, and continuous optimization.",
                  img: "/img/process-3.jpg",
                },
              ].map((step, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
                >
                  <img
                    src={step.img}
                    alt={step.title}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-6 text-center">
                    <div className="text-sm font-bold text-blue-600 mb-2">
                      {step.step}
                    </div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-28 p-10 md:p-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-black/10 blur-2xl pointer-events-none"></div>

            <h3 className="relative text-3xl md:text-4xl font-bold mb-4">
              Ready to Accelerate Your Enterprise? 🚀
            </h3>

            <p className="relative mt-2 text-white/90 max-w-2xl mx-auto text-lg leading-relaxed">
              Schedule a consultation with our technology advisors to tailor the right solution for your business.
            </p>

            <a
              href="/contact"
              className="relative inline-block mt-8 bg-white text-blue-600 hover:bg-neutral-100 px-8 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
            >
              Get in Touch Today
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
