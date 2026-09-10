"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { servicesData } from "../../../lib/servicesData";
import BackButton from "../../components/BackButton";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

export default function ServicePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const service = servicesData[slug];

  if (!service) {
    return (
      <div className="min-h-screen bg-neutral-100 flex flex-col">
        <Navbar />
        <section className="pt-20 pb-20 px-6 flex-1 flex items-center justify-center">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Service Not Found</h1>
            <Link
              href="/"
              className="inline-block px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition"
            >
              Return to Home
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  // Get other services for the bottom recommendation section
  const otherServices = Object.keys(servicesData)
    .filter((key) => key !== slug)
    .slice(0, 3)
    .map((key) => ({ slug: key, ...servicesData[key] }));

  return (
    <div className="min-h-screen bg-neutral-100 text-black">
      <Navbar />

      <section className="pt-20 pb-20 px-6 bg-neutral-100 text-black">
        <div className="max-w-7xl mx-auto my-20">

          {/* HERO SECTION */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* LEFT TEXT */}
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-4">
                ✦ Avniya Solution
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                {service.title}
              </h1>

              <p className="mt-4 text-xl font-semibold text-blue-600">
                {service.tagline}
              </p>

              <p className="mt-6 text-gray-600 leading-relaxed text-base md:text-lg">
                {service.description}
              </p>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
                >
                  Get in Touch
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl border border-gray-200 shadow-sm transition"
                >
                  Explore Offerings
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center relative">
              <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-3xl -z-10"></div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full max-w-md h-[320px] md:h-[400px] object-cover rounded-2xl shadow-xl border border-gray-100"
              />
            </div>
          </div>

          {/* FEATURES / WHAT WE OFFER */}
          <div id="features" className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                What We Offer
              </h2>
              <p className="mt-3 text-gray-600">
                Enterprise-grade capabilities tailored to build scalable, high-performing digital systems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {service.features.map((f: string, i: number) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {f}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Engineered with precision, scalable architecture, and strict security compliance.
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* TECHNOLOGIES WE USE */}
          <div className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Technologies We Use
              </h2>
              <p className="mt-3 text-gray-600">
                Powered by industry-standard frameworks, cutting-edge tools, and modern infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {service.tech.map((t: string, i: number) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3.5 bg-white text-gray-800 font-semibold rounded-xl border border-gray-200 shadow-sm hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition flex items-center gap-2.5 cursor-default"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  {t}
                </motion.div>
              ))}
            </div>
          </div>

          {/* WHY CHOOSE US / VALUE PILLARS (Matches About Page Mission/Vision/Objective) */}
          <div className="mt-24 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Enterprise Security",
                text: "Robust security protocols, data protection, and continuous vulnerability assessment built into every tier.",
              },
              {
                title: "Scalable Architecture",
                text: "High-concurrency infrastructure engineered to expand smoothly with increasing demand and data volume.",
              },
              {
                title: "Reliable Support",
                text: "Experienced cloud and software engineers dedicated to proactive monitoring, maintenance, and support.",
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

          {/* CTA BANNER */}
          <div className="mt-24 p-10 md:p-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-black/10 blur-2xl pointer-events-none"></div>

            <h3 className="relative text-3xl md:text-4xl font-bold mb-4">
              Let’s build your next big idea 🚀
            </h3>

            <p className="relative mt-2 text-white/90 max-w-2xl mx-auto text-lg leading-relaxed">
              Get in touch with us to discuss your project requirements and see how our {service.title} expertise can accelerate your business.
            </p>

            <a
              href="/contact"
              className="relative inline-block mt-8 bg-white text-blue-600 hover:bg-neutral-100 px-8 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
            >
              Contact Us
            </a>
          </div>

          {/* EXPLORE OTHER SERVICES */}
          {otherServices.length > 0 && (
            <div className="mt-24">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Explore Other Services
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                {otherServices.map((item, i) => (
                  <Link key={i} href={`/services/${item.slug}`}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100 h-full flex flex-col group cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-44 w-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="p-6 flex flex-col flex-1 justify-between">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-4 inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm">
                          Learn More <span>→</span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </div>
  );
}