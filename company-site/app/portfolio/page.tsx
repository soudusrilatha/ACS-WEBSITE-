// "use client";

// import BackButton from "../components/BackButton";
// import Footer from "../components/Footer";
// import Navbar from "../components/Navbar";

// const projects = [
//   {
//     title: "ACSFaScan",
//     category: "AI / Scanning",
//     img: "/img/ACS.jpeg",
//   },
//   {
//     title: "AI Video Analytics",
//     category: "AI / Surveillance",
//     img: "/img/ai-video.jpg",
//   },
//   {
//     title: "Kiddy Palace",
//     category: "E-Commerce",
//     img: "/img/kiddy-palace.jpeg",
//   },
//   {
//     title: "Cloud Solutions Platform",
//     category: "Cloud",
//     img: "/img/cloud.jpg",
//   },
// ];

// export default function PortfolioPage() {
//   return (
//     <div>
//       <Navbar />

//       <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-white via-indigo-400 to-rose-200 text-white">

//         <div className="max-w-7xl mx-auto">

           

//           {/* HEADER */}
//           <div className="text-center max-w-2xl mx-auto">
//             <h1 className="text-4xl md:text-5xl font-bold">
//               Our Work
//             </h1>

//             <p className="mt-4 text-gray-400">
//               A glimpse into the solutions we’ve built for our clients.
//             </p>
//           </div>

//           {/* GRID */}
//           <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

//             {projects.map((p, i) => (
//               <div
//                 key={i}
//                 className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 
//                           hover:border-blue-500/40 transition"
//               >

//                 {/* IMAGE */}
//                 <div className="overflow-hidden">
//                   <img
//                     src={p.img}
//                     alt={p.title}
//                     className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
//                   />
//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-5">
//                   <h3 className="text-lg font-semibold">{p.title}</h3>
//                   <p className="text-sm text-gray-400">{p.category}</p>
//                 </div>

//               </div>
//             ))}

//           </div>

//         </div>
//       </section>

//       <Footer />

//     </div>
//   );
// }
"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const projects = [
  {
    title: "ACSFaScan",
    category: "AI / Scanning",
    desc: "ACSFaScan is an advanced AI-powered face recognition and attendance system designed for enterprises and government organizations. It enables real-time tracking, analytics, and seamless integration with existing workflows.",
  },
  {
    title: "AI Video Analytics",
    category: "AI / Surveillance",
    desc: "A powerful AI-based surveillance solution that provides real-time detection, tracking, and automated alerts to enhance security operations.",
  },
  {
    title: "Kiddy Palace",
    category: "E-Commerce",
    desc: "A scalable and modern e-commerce platform designed for seamless shopping experiences, optimized performance, and business growth.",
  },
  {
    title: "Cloud Platform",
    category: "Cloud",
    desc: "A secure and scalable cloud infrastructure solution built to handle modern workloads with high performance and reliability.",
  },
];

export default function PortfolioPage() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <div>
      <Navbar />

      <section className="pt-32 pb-24 px-6 bg-neutral-100 text-white">
        
        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-black">Our Work</h1>
            <p className="mt-4 text-gray-700 font-semibold">
              A curated showcase of the solutions we’ve successfully delivered across multiple industries, reflecting our deep technical expertise and problem-solving approach. From concept to deployment, each solution is built to be scalable, secure, and aligned with business goals helping our clients innovate, streamline operations, and achieve sustainable growth.
            </p>
          </div>

          {/* GRID */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((p, i) => (
              <div
                key={i}
                onClick={() => setSelected(p)}
                className="cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 
                           rounded-2xl p-6 shadow-lg 
                           hover:shadow-2xl hover:bg-white/20 transition duration-300"
              >
                <p className="text-xs text-blue-900 font-bold uppercase tracking-wide">
                  {p.category}
                </p>

                <h3 className="mt-2 text-xl text-neutral-900 font-bold">
                  {p.title}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 🔥 MODAL */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[2000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-black max-w-xl w-full rounded-2xl p-8 relative shadow-2xl"
          >

            {/* CLOSE */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-2xl hover:text-red-500 transition"
            >
              ✕
            </button>

            {/* CONTENT */}
            <p className="text-sm text-blue-600 uppercase tracking-wide font-bold">
              {selected.category}
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {selected.title}
            </h2>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {selected.desc}
            </p>

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}