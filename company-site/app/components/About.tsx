// export default function About() {
//   return (
//     <section className="py-20 px-6 max-w-7xl mx-auto">
      
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold">About Us</h2>
//         <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
//           We make creativity work for your brand with scalable cloud solutions.
//         </p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-12 items-center">
        
//         <img
//           src="/img/about.jpg"
//           className="rounded-xl shadow-lg"
//         />

//         <div>
//           <h3 className="text-2xl font-semibold mb-4">
//             Welcome to Avniya Cloud Solutions
//           </h3>

//           <p className="text-gray-600 leading-relaxed">
//             We empower businesses with cloud technology, enabling digital
//             transformation, security, and scalability across industries.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();
  return (
    <section className="relative py-28 px-6 bg-gradient-to-b from-white to-gray-100 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            About <span className="text-blue-600">Us</span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            We make creativity work for your brand. Our team blends{" "}
            <span className="font-semibold text-black">innovation</span>,{" "}
            <span className="font-semibold text-black">technology</span>, and{" "}
            <span className="font-semibold text-black">strategy</span> to deliver
            impactful digital solutions.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-20 grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE CARD */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-3xl"></div>

            <img
              src="/img/about.jpg"
              alt="About"
              className="relative rounded-3xl shadow-2xl group-hover:scale-105 transition duration-500"
            />
          </motion.div>

          {/* TEXT CONTENT */}
          <motion.div
            className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-200"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-4">
              Welcome to Avniya Cloud Solutions
            </h3>

            <p className="text-gray-600 leading-relaxed">
              At Avniya Cloud Solutions, we empower businesses with cutting-edge
              cloud technology, ensuring seamless digital transformation,
              enhanced security, and unmatched scalability.
              <br /><br />
              Whether you're a startup or an enterprise, our solutions are
              designed to optimize your operations and accelerate success.
              
            </p>
            <button className="text-blue-600 text-lg" onClick={() => router.push("/about")}>learn more...</button>
          </motion.div>
        </div>

        {/* CARDS */}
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
  );
}