import { MainNavigationBarSection } from "../LandingPage/sections/MainNavigationBarSection/MainNavigationBarSection";
import { SiteFooterSection } from "../LandingPage/sections/SiteFooterSection/SiteFooterSection";
import { HeroSection } from "./sections/HeroSection";
import { LogoSection } from "./sections/LogoSection";
import { ExpertiseSection } from "./sections/ExpertiseSection";
import { WhatMakesUsDiffSection } from "./sections/WhatMakesUsDiffSection";
import { FounderSection } from "./sections/FounderSection";
import { FloatingCTASection } from "./sections/FloatingCTASection";

export const NewDesignPage = (): JSX.Element => {
    return (
        <div className="w-full relative min-h-screen flex flex-col bg-[#0b0f14] overflow-x-hidden">
            <MainNavigationBarSection />

            <main className="flex-grow flex flex-col w-full">
                <HeroSection />
                <LogoSection />
                <ExpertiseSection />
                <WhatMakesUsDiffSection />
                <FounderSection />
                <FloatingCTASection />
            </main>

            <SiteFooterSection />
        </div>
    );
};
