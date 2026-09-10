"use client";

import { useParams } from "next/navigation";
import { servicesData } from "../../../lib/servicesData";
import BackButton from "../../components/BackButton";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

export default function ServicePage() {
  const params = useParams();
  const service = servicesData[params.slug as string];

  if (!service) return <div>Service not found</div>;

  return (
    <div>
      <Navbar />

      <section className="pt-32 pb-20 px-6 bg-black text-white">

        <div className="max-w-6xl mx-auto">

           

          {/* HERO */}
          {/* HERO */}
<div className="grid md:grid-cols-2 gap-12 items-center">

  {/* LEFT TEXT */}
  <div className="max-w-xl">
    <h1 className="text-4xl md:text-5xl font-bold">
      {service.title}
    </h1>

    <p className="mt-4 text-blue-400 text-lg">
      {service.tagline}
    </p>

    <p className="mt-6 text-gray-400">
      {service.description}
    </p>
  </div>

  {/* RIGHT IMAGE */}
  <div className="flex justify-center">
    <img
      src={service.image}
      alt={service.title}
      className="w-full max-w-md object-contain rounded-2xl"
    />
  </div>

</div>

          {/* FEATURES */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-6">
              What We Offer
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              {service.features.map((f: string, i: number) => (
                <div
                  key={i}
                  className="p-5 bg-white/5 rounded-xl border border-white/10"
                >
                  ✔ {f}
                </div>
              ))}

            </div>
          </div>

          {/* TECH STACK */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-6">
              Technologies We Use
            </h2>

            <div className="flex flex-wrap gap-4">

              {service.tech.map((t: string, i: number) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white/10 rounded-lg text-sm"
                >
                  {t}
                </span>
              ))}

            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-center">

            <h3 className="text-2xl font-semibold">
              Let’s build your next big idea 🚀
            </h3>

            <p className="mt-2 text-white/80">
              Get in touch with us to discuss your project.
            </p>

            <a
              href="/contact"
              className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-lg font-medium"
            >
              Contact Us
            </a>
          </div>

        </div>
      </section>

      <Footer />

    </div>
  );
}