import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { ClientLogosSection } from "./sections/ClientLogosSection";
import { DifferentiatorsComparisonSection } from "./sections/DifferentiatorsComparisonSection/DifferentiatorsComparisonSection";
import { MobileEngineeringExpertiseSection } from "./sections/MobileEngineeringExpertiseSection/MobileEngineeringExpertiseSection";
import FounderSection from "../../components/FounderSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { MainNavigationBarSection } from "./sections/MainNavigationBarSection";
import { NewsletterSignupSection } from "./sections/NewsletterSignupSection";
import { SiteFooterSection } from "./sections/SiteFooterSection/SiteFooterSection";

export const LandingPage = (): JSX.Element => {
  return (
    <div 
      className="overflow-hidden w-full relative"
      style={{
        background: 'radial-gradient(circle at 50% 30%, rgba(0, 255, 220, 0.15), rgba(0, 0, 0, 0.95) 60%), #0b0f14'
      }}
    >
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          opacity: 0.25
        }}
      />
      <MainNavigationBarSection />
      <HeroBannerSection />
      <ClientLogosSection />
      <MobileEngineeringExpertiseSection />
      <DifferentiatorsComparisonSection />
      <FounderSection />
      <NewsletterSignupSection />
      <SiteFooterSection />

      <aside className="flex flex-col w-[260px] items-end justify-center gap-4 fixed top-[466px] right-[17px] z-50">
        <Card className="w-[234px] bg-[#1a1a1a] rounded-[14.4px] border-[0.9px] border-[#00ffff4c] shadow-[0px_9px_27px_#00000080] opacity-0 hover:opacity-100 transition-opacity duration-300">
          <CardContent className="flex flex-col items-start gap-[10.8px] p-[18px]">
            <h3 className="self-stretch [font-family:'Manrope',Helvetica] font-bold text-[#00ffff] text-[10.8px] tracking-[0] leading-[normal]">
              NEED A QUICK FIX?
            </h3>

            <p className="self-stretch [font-family:'Manrope',Helvetica] font-normal text-white text-[12.6px] tracking-[0] leading-[normal]">
              Get a <span className="font-extrabold">Free Code Review</span>{" "}
              from our experts.
            </p>

            <Button className="w-full h-[25.2px] bg-white hover:bg-gray-100 text-[#121212] rounded-[7.2px] [font-family:'Manrope',Helvetica] font-bold text-[10.8px]">
              Book a Call
            </Button>
          </CardContent>
        </Card>

        <img
          className="w-[58.48px] h-[58.99px]"
          alt="Free code review"
          src="/free_code.png"
        />
      </aside>
    </div>
  );
};
