// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import {
//   Code,
//   Smartphone,
//   Cloud,
//   Brain,
//   ShoppingCart,
//   Sparkles,
//   Video,
//   Workflow,
// } from "lucide-react";

// const servicesList = [
//   { name: "Web Development", slug: "web-development", icon: Code },
//   { name: "App Development", slug: "app-development", icon: Smartphone },
//   { name: "Cloud Computing", slug: "cloud-computing", icon: Cloud },
//   { name: "Machine Learning", slug: "machine-learning", icon: Brain },
//   { name: "E-Commerce", slug: "e-commerce", icon: ShoppingCart },
//   { name: "Digital Transformation", slug: "digital-transformation", icon: Sparkles },
//   { name: "AI Video Analytics", slug: "ai-video-analytics", icon: Video },
//   { name: "Web Methods", slug: "web-methods", icon: Workflow },
// ];

// const navItems = [
//   { name: "Home", href: "/" },
//   { name: "About", href: "/about" },
//   { name: "Portfolio", href: "/portfolio" },
//   { name: "Team", href: "/team" },
//   { name: "Career", href: "/careers" },
//   { name: "Contact", href: "/contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "auto";
//   }, [open]);

//   return (
//     <>
//       {/* NAVBAR */}
//       <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-7xl px-4 md:px-6">
        
//         <div className="
//           flex items-center justify-between 
//           bg-white/10 backdrop-blur-xl 
//           border border-white/20 
//           rounded-full shadow-xl

//           /* MOBILE */
//           px-5 py-3

//           /* DESKTOP */
//           md:px-8 md:py-4
//         ">

//           {/* LOGO */}
//           <Link href="/">
//             <Image
//               src="/logo1.png"
//               alt="Logo"
//               width={40}
//               height={40}
//               className="md:w-[50px] md:h-[50px]"
//               style={{ width: "auto", height: "auto" }}
//             />
//           </Link>

//           {/* DESKTOP NAV */}
//           <nav className="hidden md:flex gap-8 text-gray-700 font-medium text-base items-center">

//             <Link href="/" className="hover:text-blue-600 transition">
//               Home
//             </Link>

//             <Link href="/about" className="hover:text-blue-600 transition">
//               About
//             </Link>

//             {/* SERVICES */}
//             <div className="relative group">
//               <span className="cursor-pointer hover:text-blue-600 transition">
//                 Services
//               </span>

//               {/* BRIDGE */}
//               <div className="absolute top-full left-0 w-full h-4"></div>

//               {/* DROPDOWN */}
//               <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[550px]
//                               bg-white shadow-2xl rounded-2xl p-6 
//                               opacity-0 invisible group-hover:opacity-100 group-hover:visible
//                               transition z-[1001]">

//                 <div className="grid grid-cols-2 gap-4">
//                   {servicesList.map((s, i) => {
//                     const Icon = s.icon;

//                     return (
//                       <Link key={i} href={`/services/${s.slug}`}>
//                         <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition">
//                           <div className="p-2 rounded-lg bg-gray-100">
//                             <Icon className="w-5 h-5 text-blue-500" />
//                           </div>
//                           <span className="text-sm font-medium text-gray-700">
//                             {s.name}
//                           </span>
//                         </div>
//                       </Link>
//                     );
//                   })}
//                 </div>

//               </div>
//             </div>

//             {navItems.slice(2).map((item) => (
//               <Link key={item.name} href={item.href} className="hover:text-blue-600 transition">
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* HAMBURGER (TOGGLE ICON) */}
//           <button
//             onClick={() => setOpen(!open)}
//             className="md:hidden flex flex-col justify-center items-center w-8 h-8 relative z-[1001]"
//           >
//             {/* Animated Icon */}
//             <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "rotate-45" : "-translate-y-2"}`} />
//             <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "opacity-0" : ""}`} />
//             <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "-rotate-45" : "translate-y-2"}`} />
//           </button>
//         </div>
//       </header>

//       {/* MOBILE MENU */}
//       <div
//         className={`fixed inset-0 z-[999] bg-black/95 backdrop-blur-xl 
//                     flex flex-col items-center justify-center gap-6 text-white text-lg
//                     transform transition-transform duration-300
//                     ${open ? "translate-y-0" : "-translate-y-full"}`}
//       >

//         <Link href="/" onClick={() => setOpen(false)}>Home</Link>
//         <Link href="/about" onClick={() => setOpen(false)}>About</Link>

//         {/* SERVICES */}
//         <div className="text-center">
//           <button
//             onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
//             className="text-xl"
//           >
//             Services ▾
//           </button>

//           {mobileServicesOpen && (
//             <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
//               {servicesList.map((s, i) => {
//                 const Icon = s.icon;

//                 return (
//                   <Link
//                     key={i}
//                     href={`/services/${s.slug}`}
//                     onClick={() => setOpen(false)}
//                     className="flex items-center gap-2"
//                   >
//                     <Icon className="w-4 h-4 text-blue-400" />
//                     {s.name}
//                   </Link>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         {navItems.slice(2).map((item) => (
//           <Link key={item.name} href={item.href} onClick={() => setOpen(false)}>
//             {item.name}
//           </Link>
//         ))}

//       </div>
//     </>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Code,
  Smartphone,
  Cloud,
  Brain,
  ShoppingCart,
  Sparkles,
  Video,
  Workflow,
} from "lucide-react";

const servicesList = [
  { name: "Web Development", slug: "web-development", icon: Code },
  { name: "App Development", slug: "app-development", icon: Smartphone },
  { name: "Cloud Computing", slug: "cloud-computing", icon: Cloud },
  { name: "Machine Learning", slug: "machine-learning", icon: Brain },
  { name: "E-Commerce", slug: "e-commerce", icon: ShoppingCart },
  { name: "Digital Transformation", slug: "digital-transformation", icon: Sparkles },
  { name: "AI Video Analytics", slug: "ai-video-analytics", icon: Video },
  { name: "Web Methods", slug: "web-methods", icon: Workflow },
];

const navItems = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Team", href: "/team" },
  { name: "Career", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // ✅ HARD REFRESH FUNCTION
  const refreshHome = () => {
    window.location.href = "/";
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-7xl px-4 md:px-6">
        
        <div className="
          flex items-center justify-between 
          bg-white/10 backdrop-blur-xl 
          border border-white/20 
          rounded-full shadow-xl
          px-5 py-3
          md:px-8 md:py-4
        ">

          {/* LOGO (REFRESH) */}
          <button onClick={refreshHome}>
            <Image
              src="/logo1.png"
              alt="Logo"
              width={40}
              height={40}
              className="md:w-[50px] md:h-[50px]"
              style={{ width: "auto", height: "auto" }}
            />
          </button>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium text-base items-center">

            {/* HOME (REFRESH) */}
            <button
              onClick={refreshHome}
              className={`transition ${isActiveLink("/") ? "text-blue-600" : "hover:text-blue-600"}`}
            >
              Home
            </button>

            <Link
              href="/about"
              className={`transition ${isActiveLink("/about") ? "text-blue-600" : "hover:text-blue-600"}`}
            >
              About
            </Link>

            {/* SERVICES */}
            <div className="relative group">
              <Link
                href="/services"
                className={`cursor-pointer transition ${isActiveLink("/services") ? "text-blue-600" : "hover:text-blue-600"}`}
              >
                Services
              </Link>

              <div className="absolute top-full left-0 w-full h-4"></div>

              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[550px]
                              bg-white shadow-2xl rounded-2xl p-6 
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible
                              transition z-[1001]">

                <div className="grid grid-cols-2 gap-4">
                  {servicesList.map((s, i) => {
                    const Icon = s.icon;

                    return (
                      <Link key={i} href={`/services/${s.slug}`}>
                        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition">
                          <div className="p-2 rounded-lg bg-gray-100">
                            <Icon className="w-5 h-5 text-blue-500" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {s.name}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

              </div>
            </div>

            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition ${isActiveLink(item.href) ? "text-blue-600" : "hover:text-blue-600"}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 relative z-[1001]"
          >
            <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "rotate-45" : "-translate-y-2"}`} />
            <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute w-6 h-0.5 bg-black transition ${open ? "-rotate-45" : "translate-y-2"}`} />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[999] bg-black/95 backdrop-blur-xl 
                    flex flex-col items-center justify-center gap-6 text-white text-lg
                    transform transition-transform duration-300
                    ${open ? "translate-y-0" : "-translate-y-full"}`}
      >

        {/* HOME REFRESH */}
        <button
          onClick={refreshHome}
          className={`${isActiveLink("/") ? "text-blue-500" : "text-white"}`}
        >
          Home
        </button>

        <Link
          href="/about"
          onClick={() => setOpen(false)}
          className={isActiveLink("/about") ? "text-blue-500" : "text-white"}
        >
          About
        </Link>

        {/* SERVICES */}
        <div className="text-center">
          <button
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            className={`text-xl ${isActiveLink("/services") ? "text-blue-500" : "text-white"}`}
          >
            Services ▾
          </button>

          {mobileServicesOpen && (
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {servicesList.map((s, i) => {
                const Icon = s.icon;

                return (
                  <Link
                    key={i}
                    href={`/services/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4 text-blue-400" />
                    {s.name}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setOpen(false)}
            className={isActiveLink(item.href) ? "text-blue-500" : "text-white"}
          >
            {item.name}
          </Link>
        ))}

      </div>
    </>
  );
}