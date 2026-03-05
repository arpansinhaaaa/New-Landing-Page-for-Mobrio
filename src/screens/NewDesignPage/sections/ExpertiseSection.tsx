import { ChevronRight } from "lucide-react";

export const ExpertiseSection = (): JSX.Element => {
    const services = [
        {
            title: "MVP & Feature Development",
            desc: "Rapidly build and launch MVPs & new features with speed and engineering excellence.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "Compose Migration",
            desc: "Migrate from XML to Jetpack Compose for scalable, reliable UI architecture.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "Team Mentoring",
            desc: "Upskill your mobile team to unlock their full potential and accelerate delivery.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "Legacy Code Refactoring",
            desc: "Modernize your codebase for improved performance, scalability, and maintainability.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "AI-Augmented Workflows",
            desc: "Leverage AI to enhance your development process, from code generation to testing.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "CI/CD & Release",
            desc: "Automate your release pipelines for faster, more reliable deployments.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "Performance & Stability",
            desc: "Optimize app performance to boost speed, reliability, and user retention.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "AI Integration",
            desc: "Embed on-device AI to enhance user experience and automate complex workflows in real-time.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        },
        {
            title: "KMP Migration",
            desc: "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
            icon: "/images/fd135dabf10afad87e3c2ebf239c126368704cc1.svg"
        }
    ];

    return (
        <div className="relative w-full py-32 bg-gradient-to-b from-[#222] via-[#121212] to-[rgba(34,34,34,0.5)] flex flex-col items-center border-t border-[rgba(255,255,255,0.05)] overflow-hidden">
            <div className="absolute h-[152px] leading-[0] text-center w-full max-w-[600px] mb-20 z-10 px-4">
                <div className="font-['Manrope'] font-extrabold text-[32px] md:text-[48px] text-white tracking-[0.48px] whitespace-wrap md:whitespace-nowrap leading-[1.2] mb-6">
                    <p className="inline-block">How We Help Mobile Teams </p>{' '}
                    <p className="inline-block text-[#0ff] text-shadow-[0px_0px_20px_rgba(0,255,255,0.4)]">Scale</p>
                </div>
                <div className="font-['Manrope'] font-normal text-[#9ca3af] text-[16px] md:text-[18px] tracking-[0.18px] leading-[30px] w-full">
                    <p>Specialized solutions for every stage of the application lifecycle, from legacy refactoring to multiplatform architecture.</p>
                </div>
            </div>

            <div className="w-full relative mt-48 mb-12">
                {/* Visual Decorative Dots/Icons Background - from Figma */}
                <div className="absolute left-[34px] top-[-80px] w-[42px] h-[41px] opacity-50 z-0">
                    <img src="/images/1ac0299450861652fd9b7cb1bee6b279f29e3845.png" alt="" className="w-full h-full object-contain" />
                </div>
                <div className="absolute left-[508px] top-[-80px] w-[39px] h-[39px] opacity-50 z-0">
                    <img src="/images/30fe616dc42545d690fc424e99625133909c7906.png" alt="" className="w-full h-full object-contain" />
                </div>
                <div className="absolute right-[400px] top-[-80px] w-[40px] h-[40px] opacity-50 z-0">
                    <img src="/images/9c1a29955c386e8eeaa6738b34bb5ad0bc4b706d.png" alt="" className="w-full h-full object-contain" />
                </div>

                {/* Carousel Tracks */}
                <div className="w-full overflow-x-auto no-scrollbar scroll-smooth pl-4 md:pl-16 relative z-10">
                    <div className="flex gap-[24px] pb-8 items-start w-max snap-x">
                        {services.map((svc, i) => (
                            <div key={i} className="bg-black border border-[#333] flex flex-col gap-[24px] h-[287px] items-start p-[32px] rounded-[24px] w-[340px] md:w-[400px] shrink-0 snap-center hover:border-[rgba(0,255,255,0.3)] transition-colors duration-300">
                                <div className="relative shrink-0 w-[50px] h-[50px]">
                                    <div className="absolute inset-[-50%] bg-[#0f1f1f] rounded-full flex items-center justify-center opacity-80">
                                        {/* Fallback to simple icon since actual path might be localized differently */}
                                        <div className="w-[18px] h-[18px] bg-[#0ff] [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)] drop-shadow-[0_0_8px_#0ff]"></div>
                                    </div>
                                </div>
                                <div className="capitalize flex flex-col font-['Manrope'] font-bold justify-center leading-[0] relative shrink-0 text-white whitespace-pre-wrap">
                                    <p className="text-[20px] leading-[24px] h-[48px] flex items-center">{svc.title}</p>
                                </div>
                                <div className="flex flex-col font-['Manrope'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#9ca3af] text-[15px] md:text-[16px]">
                                    <p className="leading-[22px] md:leading-[20px] h-[60px]">{svc.desc}</p>
                                </div>
                                <div className="bg-white hover:bg-gray-200 cursor-pointer transition-colors duration-300 flex h-[41px] items-center justify-center px-[32px] py-[10px] rounded-[100px] shrink-0 w-max">
                                    <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-black whitespace-nowrap">
                                        <p className="leading-[20px]">Learn More</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="absolute right-8 top-1/2 -translate-y-1/2 w-[50px] h-[50px] bg-[rgba(255,255,255,0.1)] backdrop-blur-md rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-white hover:text-black transition-all hidden md:flex z-20 border border-[rgba(255,255,255,0.2)]">
                    <ChevronRight className="w-6 h-6" />
                </div>
            </div>

            <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 w-[58px] h-[10px] flex items-center justify-center">
                <img src="/images/4be6338cb419989cb4c1421ede72d74b15a58518.svg" alt="" className="h-full w-auto opacity-70" />
            </div>
        </div>
    );
};
