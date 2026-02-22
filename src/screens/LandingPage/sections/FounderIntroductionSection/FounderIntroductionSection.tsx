import { ArrowRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const stats = [
  { label: "YEARS EXP", value: "13" },
  { label: "UNICORNS", value: "6" },
  { label: "BOOKS AUTHORED", value: "3" },
];

export const FounderIntroductionSection = (): JSX.Element => {
  return (
    <section 
      className="relative w-full py-8 sm:py-12"
      style={{
        background: '#222222',
        position: 'relative',
        width: '100%',
        overflowY: 'scroll'
      }}
    >
      <div 
        className="absolute top-[50px] sm:top-[102px] left-[20px] sm:left-[87px] right-[20px] sm:right-[30px] flex items-center justify-center"
        style={{
          fontFamily: 'Impact-Regular, Helvetica',
          fontWeight: 'normal',
          color: '#6d6d6d33',
          fontSize: 'clamp(80px, 20vw, 380px)',
          letterSpacing: 'clamp(120px, 4vw, 70px)',
          lineHeight: '6px',
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      >
        FOUNDeER
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-8 sm:mb-12">
          <h2 
            className="text-white mb-6 sm:mb-8 text-center"
            style={{
              fontFamily: 'Manrope, Helvetica',
              fontWeight: '800',
              fontSize: 'clamp(24px, 5vw, 40px)',
              lineHeight: 'clamp(36px, 7.5vw, 60px)',
              letterSpacing: 'clamp(0.5px, 0.1vw, 1.92px)',
              display: 'flex',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            Meet Our
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-center max-w-7xl mx-auto">
          <div className="flex flex-col items-center lg:items-start space-y-6 sm:space-y-8 order-2 lg:order-1">
            <div className="flex flex-row lg:flex-col items-center justify-center lg:justify-start gap-4 sm:gap-8 w-full">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="relative h-[35px] sm:h-[43px] overflow-hidden">
                    <div 
                      className="flex items-center justify-center text-white whitespace-nowrap"
                      style={{
                        fontFamily: 'Manrope, Helvetica',
                        fontWeight: '700',
                        fontSize: 'clamp(24px, 4vw, 40px)',
                        lineHeight: 'clamp(36px, 6vw, 60px)',
                        letterSpacing: 'clamp(0.5px, 0.1vw, 1.44px)',
                        display: 'flex',
                        alignItems: 'center',
                        textAlign: 'center'
                      }}
                    >
                      {stat.value}+
                    </div>
                  </div>
                  <div 
                    className="flex items-center justify-center mt-2 whitespace-nowrap"
                    style={{
                      fontFamily: 'Manrope, Helvetica',
                      fontWeight: '500',
                      fontSize: 'clamp(10px, 2.5vw, 14px)',
                      lineHeight: 'clamp(15px, 3vw, 20px)',
                      color: '#808080',
                      letterSpacing: 'clamp(0.2px, 0.05vw, 0.48px)',
                      display: 'flex',
                      alignItems: 'center',
                      textAlign: 'center'
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <Button 
              className="text-[#121212] flex items-center justify-center gap-3 w-full sm:w-auto"
              style={{
                background: '#00FFFF',
                borderRadius: '30px',
                height: 'clamp(48px, 8vw, 57px)',
                padding: 'clamp(12px, 2vw, 16px)',
                fontFamily: 'Manrope, Helvetica',
                fontWeight: '600',
                fontSize: 'clamp(14px, 2.5vw, 16px)',
                lineHeight: 'clamp(18px, 3vw, 20px)',
                letterSpacing: '0.1px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <span className="text-sm sm:text-base">BOOK A FOUNDER'S CALL</span>
              <div 
                className="rounded-full flex items-center justify-center"
                style={{
                  background: '#121212',
                  width: 'clamp(28px, 5vw, 36px)',
                  height: 'clamp(28px, 5vw, 36px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#00ffff]" />
              </div>
            </Button>
          </div>

          <div className="relative flex justify-center order-1 lg:order-2 mb-6 lg:mb-0">
            <img
              className="w-[clamp(200px, 40vw, 524px)] h-[clamp(200px, 40vw, 510px)] object-contain"
              alt="Founder"
              src="/group-8.png"
            />
            <img
              className="absolute top-[clamp(120px, 25vw, 320px)] left-1/2 -translate-x-1/2 w-[clamp(60px, 15vw, 174px)] h-[clamp(80px, 20vw, 216px)]"
              alt="Vector decoration"
              src="/vector-1-1.svg"
            />
          </div>

          <div className="flex flex-col items-center lg:items-end space-y-4 sm:space-y-6 order-3">
            <h3 
              className="text-white text-center lg:text-right"
              style={{
                fontFamily: 'Manrope, Helvetica',
                fontWeight: '700',
                fontSize: 'clamp(20px, 4vw, 32px)',
                lineHeight: 'clamp(30px, 6vw, 60px)',
                letterSpacing: 'clamp(0.5px, 0.1vw, 1.28px)',
                display: 'flex',
                alignItems: 'center',
                textAlign: 'center'
              }}
            >
              Rivu Chakraborty
            </h3>
            <p 
              className="text-center lg:text-right max-w-full lg:max-w-[367px]"
              style={{
                fontFamily: 'Manrope, Helvetica',
                fontWeight: '400',
                fontSize: 'clamp(14px, 2.5vw, 16px)',
                lineHeight: 'clamp(20px, 4vw, 31px)',
                color: '#B0B0B0',
                letterSpacing: '0.02em',
                display: 'flex',
                alignItems: 'center',
                textAlign: 'center'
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
};
