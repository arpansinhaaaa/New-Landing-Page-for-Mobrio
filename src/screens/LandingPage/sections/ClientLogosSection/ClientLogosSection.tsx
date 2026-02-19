export const ClientLogosSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-8 px-4 py-3.5 relative">
      <h2 className="relative w-full max-w-[1440px] [font-family:'Manrope',Helvetica] font-medium text-white text-xl text-center tracking-[0] leading-5">
        Scaled solutions for millions worldwide at unicorns and industry leaders
      </h2>

      <div className="relative w-full max-w-[1440px] h-[65px] overflow-hidden">
        <div
          className="flex animate-marquee"
          style={{ "--duration": "30s" } as React.CSSProperties}
        >
          <img
            className="h-[65px] w-auto"
            alt="Company logos"
            src="/frame-1-1.svg"
          />
        </div>
      </div>

      <p className="relative w-full max-w-[1277px] [font-family:'Manrope',Helvetica] font-light text-[#ffffff73] text-xs text-center tracking-[0] leading-5">
        Experiences gained through Mobrio Studio and/or Rivu Chakraborty&#39;s
        previous roles/involvements at these organizations. Logos are trademarks
        of their respective owners and are shown solely to indicate prior
        experience; <br />
        Mobrio Studio and Rivu Chakraborty make no claim of ownership or
        endorsement.
      </p>

      <div className="relative w-full max-w-[1362px] h-px bg-white/10" />
    </section>
  );
};
