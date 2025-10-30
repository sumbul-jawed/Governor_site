import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-[97vh] md:py-28 pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/back.jpeg')] bg-cover bg-top opacity-20"></div>
      <div className="max-w-[90%] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Text Section */}
          <div className="md:w-[50%] relative z-50 text-center md:text-left px-4">
            <h1 className="md:text-5xl text-3xl text-[#044E83] mb-6">
              <span className="font-bold md:text-[68px] text-4xl">
                Governor Sindh
              </span>{" "}
              Kamran Khan Tessori
            </h1>
            <h2 className="text-[#2EB6E8] text-2xl md:text-4xl font-extrabold mb-6">
              Certified Cloud Applied Generative AI Engineer (GenEng)
            </h2>
            <h4 className="text-[#044E83] text-lg md:text-2xl font-extrabold mb-4">
              Earn up to $5,000 / month
            </h4>
            <h3 className="text-[#044E83] text-lg md:text-3xl font-extrabold">
              Now admissions are open in Hyderabad
            </h3>
            <div className="mt-6 flex flex-col md:flex-row gap-4 md:gap-8 items-center">
              <button className="bg-[#044E83] text-white font-bold px-8 py-3 rounded-lg">
                Apply Now
              </button>
              <div className="flex flex-col gap-1 items-center">
                <span className="text-[#044E83] text-2xl md:text-3xl font-extrabold">
                  562,143
                </span>
                <span className="text-sm md:text-base">Accepted Applications</span>
              </div>
            </div>
          </div>
          {/* Image Section */}
          <div className="md:w-[50%] mt-6 md:mt-0 flex justify-center">
            <Image
              src="/cover.png"
              alt="governor"
              width={900}
              height={900}
              className="w-[80%] md:w-full h-auto max-w-[900px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
