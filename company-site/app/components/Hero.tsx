// import Link from "next/link";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center">

//       {/* Background Image */}
//       <div className="absolute inset-0">
//         <img
//           src="/img/slider-1.jpg"
//           alt="Hero Background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Overlay (IMPORTANT for contrast) */}
//       <div className="absolute inset-0 bg-black/70"></div>

//       {/* Content */}
//       <div className="relative z-10 max-w-4xl text-center px-6">
        
//         <h1 className="text-white font-bold leading-tight 
//                        text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
//           Future-Ready Digital Solutions for Modern Enterprises
//         </h1>

//         <p className="mt-6 text-gray-300 text-base sm:text-lg md:text-xl">
//           We engineer secure, scalable cloud and product solutions that 
//           accelerate growth, performance, and digital transformation.
//         </p>

//         {/* CTA Buttons */}
//         <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          
//           <Link
//             href="/contact"
//             className="bg-blue-600 hover:bg-blue-700 text-white 
//                        px-6 py-3 rounded-lg font-medium transition"
//           >
//             Start Your Project
//           </Link>

//           <Link
//             href="/services"
//             className="border border-white text-white 
//                        px-6 py-3 rounded-lg font-medium 
//                        hover:bg-white hover:text-black transition"
//           >
//             Explore Services
//           </Link>

//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import TextGenerate from "../components/TextGenerate";
import HighlightText from "../components/HighlightText";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-indigo-400 to-rose-200 overflow-hidden">

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2  pt-20 sm:pt-0 gap-10 items-center w-full">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-gray-700 font-bold leading-tight text-4xl md:text-6xl">
            <TextGenerate text="Future-Ready Digital Solutions" />
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            We engineer{" "}
            <HighlightText delay={0.2}>secure</HighlightText>,{" "}
            <HighlightText delay={0.4}>scalable</HighlightText>{" "}
            cloud and product solutions that{" "}
            <HighlightText delay={0.6}>accelerate growth</HighlightText>,{" "}
            <HighlightText delay={0.8}>enhance performance</HighlightText>, and drive{" "}
            <HighlightText delay={1.0}>digital transformation</HighlightText>. Our solutions are built to be{" "}
            <HighlightText delay={1.2}>resilient</HighlightText>,{" "}
            <HighlightText delay={1.4}>efficient</HighlightText>, and ready for the future.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Start Your Project
            </Link>

            <Link
              href="/services"
              className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              Explore Services
            </Link>
          </div>
        </motion.div>

        {/* RIGHT VISUALS */}
        <div className="relative flex justify-center items-center">

          {/* Main Image */}
          <motion.img
            src="/img/hero-main.jpg"
            alt="Main Illustration"
            className="w-[90%] md:w-[80%] rounded-xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />

          {/* Floating Image 1 */}
          <motion.img
            src="/img/hero-secondary-1.jpg"
            alt="Secondary"
            className="absolute top-[-20px] left-[-30px] w-32 md:w-40 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          />

          {/* Floating Image 2 */}
          <motion.img
            src="/img/hero-secondary-2.jpg"
            alt="Secondary"
            className="absolute bottom-[-20px] right-[-30px] w-32 md:w-40 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          />
        </div>
      </div>
    </section>
  );
}