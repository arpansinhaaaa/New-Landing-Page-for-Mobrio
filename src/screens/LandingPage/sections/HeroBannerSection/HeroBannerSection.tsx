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
    <section className="relative w-full overflow-hidden pt-16 pb-0 px-4">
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
          <Button className="w-[179px] h-[57px] bg-[#00ffff] hover:bg-white hover:text-black text-[#222222] [font-family:'Manrope',Helvetica] font-semibold text-base tracking-[0.10px] rounded-[30px] transition-all duration-300">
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
          {/* Section removed as requested. */}
        </div>
      </div>
    </section>
  );
};
