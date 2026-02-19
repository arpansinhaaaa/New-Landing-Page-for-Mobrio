import { ArrowRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const stats = [
  { label: "YEARS EXP", value: "13" },
  { label: "UNICORNS", value: "6" },
  { label: "BOOKS AUTHORED", value: "3" },
];

export const FounderIntroductionSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12 bg-[linear-gradient(180deg,rgba(34,34,34,1)_0%,rgba(5,5,5,1)_30%,rgba(34,34,34,0)_100%)]">
      <div className="absolute top-[102px] left-[87px] right-[30px] flex items-center justify-center [font-family:'Impact-Regular',Helvetica] font-normal text-[#6d6d6d33] text-[285px] tracking-[42.75px] leading-6 pointer-events-none overflow-hidden">
        FOUNDER
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-12">
          <h2 className="[font-family:'Manrope',Helvetica] font-extrabold text-white text-5xl tracking-[1.92px] leading-6 mb-8">
            Meet Our
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-7xl mx-auto">
          <div className="flex flex-col items-start space-y-8">
            <div className="flex items-center gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="relative h-[43px] overflow-hidden">
                    <div className="flex items-center justify-center [font-family:'Manrope',Helvetica] font-bold text-white text-4xl text-center tracking-[1.44px] leading-[43.2px] whitespace-nowrap">
                      {stat.value}+
                    </div>
                  </div>
                  <div className="flex items-center justify-center [font-family:'Manrope',Helvetica] font-semibold text-[#808080] text-xs text-center tracking-[0.48px] leading-[14.4px] mt-2 whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <Button className="bg-[#00ffff] hover:bg-[#00cccc] text-[#121212] rounded-[30px] h-16 px-8 [font-family:'Manrope',Helvetica] font-bold text-lg tracking-[0.72px]">
              BOOK A FOUNDER&apos;S CALL
              <div className="ml-3 bg-[#121212] rounded-full w-9 h-9 flex items-center justify-center">
                <ArrowRightIcon className="w-4 h-4 text-[#00ffff]" />
              </div>
            </Button>
          </div>

          <div className="relative flex justify-center">
            <img
              className="w-[524px] h-[510px] object-contain"
              alt="Founder"
              src="/group-8.png"
            />
            <img
              className="absolute top-[320px] left-1/2 -translate-x-1/2 w-[174px] h-[216px]"
              alt="Vector decoration"
              src="/vector-1-1.svg"
            />
          </div>

          <div className="flex flex-col items-end space-y-6">
            <h3 className="[font-family:'Manrope',Helvetica] font-bold text-white text-[32px] text-right tracking-[1.28px] leading-6">
              Rivu Chakraborty
            </h3>
            <p className="[font-family:'Manrope',Helvetica] font-normal text-[#b0b0b0] text-base text-right tracking-[0.64px] leading-[25.6px] max-w-[367px]">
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
};
