// "use client";

// import { useState } from "react";

// export default function Contact() {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     message: "",
//   });

//   return (
//     <section className="py-28 px-6 bg-black text-white">

//       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

//         {/* LEFT INFO */}
//         <div>
//           <h2 className="text-4xl md:text-5xl font-bold">
//             Let’s Build Something <span className="text-blue-500">Great</span>
//           </h2>

//           <p className="mt-6 text-gray-400">
//             We’d love to hear about your project. Reach out and let’s create
//             scalable, future-ready solutions together.
//           </p>

//           <div className="mt-8 space-y-4 text-gray-300">
//             <p>📞 +91 6309606839</p>
//             <p>📧 hrconsultant@avniya.in</p>
//           </div>
//         </div>

//         {/* FORM */}
//         <form className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md space-y-6">

//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
//                        focus:border-blue-500 focus:outline-none"
//           />

//           <input
//             type="tel"
//             placeholder="Phone Number"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
//                        focus:border-blue-500 focus:outline-none"
//           />

//           <input
//             type="email"
//             placeholder="Email Address"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
//                        focus:border-blue-500 focus:outline-none"
//           />

//           <textarea
//             placeholder="Your Message"
//             rows={4}
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
//                        focus:border-blue-500 focus:outline-none"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 transition 
//                        py-3 rounded-lg font-medium"
//           >
//             Send Message
//           </button>

//         </form>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent!", {
          duration: 3000,
        });
        setForm({ name: "", phone: "", email: "", message: "" });
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <section className="pt-20 pb-20 px-6 bg-neutral-100 text-black">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT INFO */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Let’s Build Something <span className="text-blue-500">Great</span>
          </h2>

          <p className="mt-6 text-gray-600">
            We’d love to hear about your project. Reach out and let’s create
            scalable, future-ready solutions together.
          </p>

          <div className="mt-8 space-y-4 text-gray-700">
            <p>📞 +91 6309606839</p>
            <p>📧 hrconsultant@avniya.in</p>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md space-y-6"
        >

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder:text-gray-500
                       focus:border-blue-500 focus:outline-none"
          />

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full p-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder:text-gray-500
                       focus:border-blue-500 focus:outline-none"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full p-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder:text-gray-500
                       focus:border-blue-500 focus:outline-none"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={4}
            required
            className="w-full p-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder:text-gray-500
                       focus:border-blue-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition 
                       py-3 rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>
    </section>
  );
}