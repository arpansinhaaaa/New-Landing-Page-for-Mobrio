"use client";

const stats = [
  { value: "13+", label: "YEARS EXP" },
  { value: "6+", label: "UNICORNS" },
  { value: "3+", label: "BOOKS AUTHORED" },
];

export default function FounderSection() {
  return (
    <section
      id="about"
      className="relative w-full py-20 bg-[#0A0A0A] overflow-hidden"
    >
      {/* Background gradient and effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#050505] to-[#222222] opacity-90" />
      
      {/* Giant FOUNDER watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="font-bold tracking-tight text-white/5"
          style={{
            fontSize: "clamp(8rem, 20vw, 20rem)",
            letterSpacing: "0.05em",
            fontFamily: "Inter, sans-serif",
          }}
        >
          FOUNDER
        </span>
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 z-10">
        {/* Meet Our heading */}
        <h2 
          className="font-bold text-white mb-16"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
          }}
        >
          Meet Our
        </h2>

        {/* Three column layout */}
        <div className="flex flex-col lg:flex-row items-end gap-8 lg:gap-0">
          
          {/* LEFT: Stats + CTA */}
          <div className="flex flex-col items-start gap-12 lg:gap-16 order-1 lg:order-1">
            {/* Stats */}
            <div className="flex gap-8 lg:gap-12">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-start">
                  <span 
                    className="font-black text-white leading-none mb-2"
                    style={{
                      fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span 
                    className="text-white/50 uppercase tracking-wider"
                    style={{
                      fontSize: "clamp(0.6rem, 1.2vw, 0.75rem)",
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button className="inline-flex items-center gap-3 bg-[#00FFFF] hover:bg-[#00CCCC] text-black font-bold text-sm tracking-wider px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap">
              BOOK A FOUNDER&apos;S CALL
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19Z" fill="black"/>
              </svg>
            </button>
          </div>

          {/* CENTER: Founder Image */}
          <div className="flex-1 flex justify-center items-end order-2 lg:order-2 my-8 lg:my-0 lg:mt-20">
            <div className="relative w-full max-w-[560px] aspect-[4/5]">
              <img
                src="/images/image.png"
                alt="Rivu Chakraborty"
                className="w-full h-full object-contain grayscale contrast-105 brightness-110"
                style={{
                  filter: "grayscale(100%) contrast(1.1) brightness(1.1)",
                }}
              />
            </div>
          </div>

          {/* RIGHT: Name + Bio */}
          <div className="flex flex-col items-end gap-6 order-3 lg:order-3">
            <h3 
              className="font-bold text-white text-right"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
              }}
            >
              Rivu Chakraborty
            </h3>
            <p 
              className="text-white/60 text-right leading-relaxed max-w-[350px]"
              style={{
                fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              Former Mobile Platform &amp; DevX lead at JioCinema/JioHotstar.
              Founded Mobrio Studio to help startups fix, modernize, and scale
              mobile apps with senior engineering leadership and AI-driven
              efficiency.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
