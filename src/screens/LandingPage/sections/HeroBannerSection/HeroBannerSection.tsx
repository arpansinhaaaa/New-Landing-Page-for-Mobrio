import { Button } from "../../../../components/ui/button";

const companyLogos = [
  { name: "BYJU'S", color: "text-[#8b4f9f]" },
  { name: "FRONTIER", color: "text-[#5a5a5a]" },
  { name: "in", color: "text-[#0077b5]" },
  { name: "JioCinema", color: "text-white" },
  { name: "tally", color: "text-[#0066cc]" },
  { name: "gojek", color: "text-[#00aa13]" },
];

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden py-16 px-4">
      <div className="absolute top-[-51px] left-[calc(50%_-_600px)] w-[1200px] h-[500px] bg-[#04585d59] rounded-[600px/250px] blur-[150px]" />

      <img
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        alt="Frame"
        src="/frame-421.svg"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col items-center gap-8">
        <h1 className="[font-family:'Space_Grotesk',Helvetica] font-bold text-[80px] text-center tracking-[0] leading-[80px] mt-16">
          <span className="text-[#f0f0f0]">Scalable </span>
          <span className="text-[#00ffff]">
            Mobile <br />
            Engineering
          </span>
          <span className="text-[#f0f0f0]"> Solutions</span>
        </h1>

        <p className="max-w-[600px] [font-family:'Manrope',Helvetica] font-normal text-base text-center">
          <span className="font-semibold text-[#b0b0b0bd] tracking-[0] leading-[31px]">
            Your trusted mobile development expert specializing in fixing vibe
            coded apps, legacy refactoring, and Kotlin Multiplatform migrations.
            Led by industry expert{" "}
          </span>
          <span className="font-extrabold text-[#b0b0b0bd] tracking-[0] leading-[31px]">
            Rivu Chakraborty
          </span>
          <span className="font-semibold text-[#b0b0b0bd] tracking-[0] leading-[31px]">
            .
          </span>
        </p>

        <div className="flex gap-6 mt-8">
          <Button className="w-[179px] h-[57px] bg-[#00ffff] hover:bg-[#00ffff]/90 text-[#222222] [font-family:'Manrope',Helvetica] font-semibold text-base tracking-[0.10px] rounded-[30px]">
            Our Services
          </Button>
          <Button
            variant="outline"
            className="w-[178px] h-[57px] border-2 border-[#00ffff] bg-transparent hover:bg-[#00ffff]/10 text-[#f0f0f0] [font-family:'Manrope',Helvetica] font-semibold text-base tracking-[0.10px] rounded-[30px]"
          >
            Our Products
          </Button>
        </div>

        <div className="mt-16 w-full">
          <p className="text-center text-[#b0b0b0bd] text-sm mb-6 [font-family:'Manrope',Helvetica]">
            Scaled solutions for millions worldwide at unicorns and industry
            leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {companyLogos.map((logo, index) => (
              <div
                key={index}
                className={`${logo.color} text-2xl font-bold [font-family:'Manrope',Helvetica]`}
              >
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
