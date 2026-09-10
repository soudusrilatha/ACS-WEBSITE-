"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code,
  Smartphone,
  Cloud,
  Brain,
  ShoppingCart,
  Sparkles,
  Video,
  Workflow
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern, scalable, and high-performance web applications tailored to your business needs.",
    slug: "web-development",
    icon: Code,
  },
  {
    title: "App Development",
    desc: "Robust mobile and enterprise applications built with cutting-edge technologies.",
    slug: "app-development",
    icon: Smartphone,
  },
  {
    title: "Cloud Computing",
    desc: "Secure and scalable cloud infrastructure to optimize performance and reduce costs.",
    slug: "cloud-computing",
    icon: Cloud,
  },
  {
    title: "Machine Learning",
    desc: "Data-driven intelligence and predictive analytics to power smarter decisions.",
    slug: "machine-learning",
    icon: Brain,
  },
  {
    title: "E-Commerce",
    desc: "End-to-end e-commerce platforms for seamless digital selling experiences.",
    slug: "e-commerce",
    icon: ShoppingCart,
  },
  {
    title: "Digital Transformation",
    desc: "Transform your business with AI, automation, and next-gen technologies.",
    slug: "digital-transformation",
    icon: Sparkles,
  },
  {
    title: "AI Video Analytics",
    desc: "Transforms surveillance into intelligent monitoring using AI-powered detection, tracking, and real-time alerts.",
    slug: "ai-video-analytics",
    icon: Video,
  },
  {
    title: "Web Methods",
    desc: "Enables seamless connectivity between applications, APIs, and enterprise systems for reliable data exchange.",
    slug: "web-methods",
    icon: Workflow,
  },
];

export default function Services() {
  return (
    <section className="py-28 px-6 bg-gradient-to-br from-white via-indigo-400 to-rose-200 text-white">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 relative overflow-hidden shimmer-text">
            Our Services
          </h2>

          <p className="mt-6 text-gray-700 font-semibold">
           We deliver end-to-end technology solutions designed to help businesses scale, adapt, and stay ahead in a rapidly evolving digital landscape. From intuitive web and mobile applications to advanced cloud infrastructure and AI-driven systems, our services are built with performance, security, and long-term growth in mind. We focus on turning ideas into impactful digital products that create real business value.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <Link key={i} href={`/services/${service.slug}`}>
                
                <motion.div
                  className="relative p-6 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl
                             hover:border-blue-500/50 transition cursor-pointer group "
                  whileHover={{ y: -8 }}
                >
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 
                                  opacity-0 group-hover:opacity-100 rounded-2xl transition"></div>

                  {/* ICON */}
                  <div className="relative mb-4 inline-flex p-3 rounded-xl 
                                  bg-blue-50 group-hover:bg-blue-600 transition duration-300">
                    <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition duration-300" />
                  </div>

                  {/* TITLE */}
                  <h3 className="relative text-xl text-gray-900 font-semibold mb-2 group-hover:text-blue-600 transition">
                    {service.title}
                  </h3>

                  {/* DESC */}
                  <p className="relative text-gray-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>

              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}///////////