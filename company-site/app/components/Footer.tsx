import Link from "next/link";
import { FaXTwitter, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#0b1c34] text-white pt-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        {/* ABOUT */}
        <div>
          <h3 className="font-semibold text-lg mb-4 border-b border-gray-600 inline-block pb-2">
            ABOUT US
          </h3>

          <ul className="mt-4 space-y-3 text-gray-300">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/services">Our services</Link></li>
            <li><Link href="#">Terms & condition</Link></li>
            <li><Link href="#">Privacy policy</Link></li>
          </ul>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold text-lg mb-4 border-b border-gray-600 inline-block pb-2">
            USEFUL LINKS
          </h3>

          <ul className="mt-4 space-y-3 text-gray-300">
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/team">Team</Link></li>
            <li><Link href="/careers">Career</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold text-lg mb-4 border-b border-gray-600 inline-block pb-2">
            CONTACT US
          </h3>

          <p className="text-gray-300 mt-4 leading-relaxed">
            <strong>Avniya Cloud Solutions Private Limited.</strong><br />
            flat No 202,<br />
            Sri Vaishnavi Towers, Gachibowli,<br />
            Hyderabad, Rangareddy, Telangana, 500032 <br />
            <strong>Phone:</strong> +91-6309606839 <br />
            <strong>Email:</strong> avniyacloudsolutions@avniya.in
          </p>

          {/* SOCIALS */}
          
<div className="flex gap-4 mt-4">

  <a
    href="https://x.com/AvniyaS37773"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/10 rounded-md hover:bg-blue-500 transition"
  >
    <FaXTwitter />
  </a>

  <a
    href="linkedin.com/company/avniya-cloud-solutions"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/10 rounded-md hover:bg-blue-500 transition"
  >
    <FaLinkedinIn />
  </a>

  <a
    href="https://instagram.com/yourhandle"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/10 rounded-md hover:bg-blue-500 transition"
  >
    <FaInstagram />
  </a>

  <a
    href="https://facebook.com/yourpage"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/10 rounded-md hover:bg-blue-500 transition"
  >
    <FaFacebookF />
  </a>

</div>
      </div>

      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-400 text-sm mt-12 py-6 border-t border-gray-700">
        Copyright ©2025 Avniya cloud solutions. All Rights Reserved.
      </div>

    </footer>
  );
}