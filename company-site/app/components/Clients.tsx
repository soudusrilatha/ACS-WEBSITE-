export default function Clients() {
  const logos = [
    "/img/ACS.png",
    "/img/governamentof telangana.png",
    "/img/kiddy-palace.jpeg",
    "/img/filmchamberofcommers24crafts.png",
  ];

  return (
    <section className="py-28 px-6 bg-white">

      <div className="max-w-6xl mx-auto text-center">

        {/* HEADER */}
        <h2 className="text-3xl md:text-4xl font-bold">
          Trusted by <span className="text-blue-600">Our Clients</span>
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Organizations that trust our technology and solutions.
        </p>

        {/* LOGOS */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-12">

          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="client"
              className="h-20 md:h-24 object-contain"
            />
          ))}

        </div>

      </div>
    </section>
  );
}