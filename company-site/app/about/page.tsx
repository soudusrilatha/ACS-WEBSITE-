"use client";
import BackButton from "../components/BackButton";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div>
      <Navbar />

      <section className="pt-20 pb-20 px-6 bg-neutral-100 text-black">

        <div className="max-w-7xl mx-auto my-20">

          {/* BACK BUTTON */}
          

          {/* HEADER */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold">
              About Us
            </h1>

            <p className="mt-4 text-gray-600">
              We combine creativity with cutting-edge technology to build solutions that elevate your brand and accelerate business growth. Driven by innovation, cloud expertise, and continuous improvement, our team delivers scalable, secure, and future-ready digital experiences.
            </p>
          </div>

          {/* MAIN SECTION */}
          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">

            <img
              src="/img/teamwork.jpg"
              className="rounded-2xl shadow-lg"
            />

            <div>
              <h2 className="text-2xl font-semibold mb-4 text-blue-600">
                Welcome to Avniya Cloud Solutions
              </h2>

              <p className="text-gray-600 leading-relaxed">
                At Avniya Cloud Solutions, we empower businesses with cutting-edge
                cloud technology, ensuring seamless digital transformation,
                enhanced security, and unmatched scalability.
                <br /><br />
                Whether you're a startup or an enterprise, our solutions are
                designed to optimize your operations and accelerate success.
              </p>
            </div>
          </div>

          {/* FLOW / PROCESS SECTION 🔥 */}
          <div className="mt-24">

              <h2 className="text-3xl font-bold text-center mb-12">
                  How We Work
              </h2>

              <div className="grid md:grid-cols-3 gap-8">

                  {[
                  {
                      title: "Understand",
                      desc: "We deeply understand your business needs and challenges.",
                      img: "/img/process-1.jpg",
                  },
                  {
                      title: "Build",
                      desc: "We design and develop scalable and high-performance solutions.",
                      img: "/img/process-2.jpg",
                  },
                  {
                      title: "Scale",
                      desc: "We help you grow with optimized and future-ready systems.",
                      img: "/img/process-3.jpg",
                  },
                  ].map((step, i) => (
                  <div
                      key={i}
                      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
                  >

                      {/* IMAGE */}
                      <img
                      src={step.img}
                      className="h-44 w-full object-cover"
                      alt={step.title}
                      />

                      {/* CONTENT */}
                      <div className="p-6 text-center">

                      <div className="text-sm font-bold text-blue-600 mb-2">
                          Step 0{i + 1}
                      </div>

                      <h3 className="font-semibold text-lg mb-2">
                          {step.title}
                      </h3>

                      <p className="text-gray-600 text-sm">
                          {step.desc}
                      </p>

                      </div>
                  </div>
                  ))}

              </div>
              </div>

          {/* MISSION / VISION / OBJECTIVE */}
          <div className="mt-24 grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Our Mission",
                text: "Deliver reliable, secure, and scalable cloud solutions that simplify operations and drive sustainable growth.",
              },
              {
                title: "Our Vision",
                text: "Make digital transformation simple, accessible, and secure for businesses worldwide.",
              },
              {
                title: "Our Objective",
                text: "Enable organizations to adopt cloud technologies with maximum value and minimal disruption.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition duration-300 border border-gray-100 cursor-pointer"
                whileHover={{ y: -8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 hover:opacity-100 transition"></div>

                <h4 className="relative text-xl font-semibold mb-3">
                  {item.title}
                </h4>

                <p className="relative text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      
      <Footer />

    </div>
  );
}