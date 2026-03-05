export const HeroSection = (): JSX.Element => {
    return (
        <div className="relative w-full overflow-hidden min-h-screen pt-32 pb-24 flex flex-col items-center justify-center -mt-[89px]">
            <div className="relative w-full h-[582px] overflow-hidden mt-[89px]">
                {/* Background Elements */}
                <div className="absolute h-[723px] left-0 top-0 w-full z-0">
                    <div
                        className="absolute h-[723px] w-full top-0 left-0"
                        style={{ maskImage: `url('/images/c5ac8d5e6c9e92352599198d0f37d8806e35cb14.svg')`, WebkitMaskImage: `url('/images/c5ac8d5e6c9e92352599198d0f37d8806e35cb14.svg')`, maskSize: '1440px 723px', maskRepeat: 'no-repeat', maskPosition: 'center top' }}
                    >
                        <div className="w-full h-full bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:18px_18px] opacity-25"></div>
                    </div>
                    <div className="absolute inset-0 z-0 opacity-40">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.1)_0,rgba(0,0,0,0)_50%)]" />
                        <div className="w-full h-full bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:24px_24px]" />
                    </div>
                </div>

                {/* Content Container */}
                <div className="relative z-10 w-full h-full flex flex-col items-center pt-[100px]">

                    {/* Headline */}
                    <h1 className="font-['Space_Grotesk'] font-bold text-[60px] md:text-[80px] text-center leading-[1.1] text-white">
                        Scalable <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffff] to-[#00aaaa]">Mobile Engineering</span><br />
                        Solutions
                    </h1>

                    {/* Subtitle */}
                    <p className="mt-[40px] w-full max-w-[800px] font-['Manrope'] font-normal text-[18px] text-[rgba(176,176,176,0.9)] text-center leading-[1.6] px-4">
                        You trusted mobile development expert specializing in fixing vibe coded apps, legacy refactoring, and Kotlin Multiplatform migrations. Led by industry expert <span className="font-bold text-white">Rivu Chakraborty</span>.
                    </p>

                    {/* CTAs */}
                    <div className="mt-[50px] flex gap-[24px] items-center justify-center">
                        <button className="bg-gradient-to-r from-[#00ffff] to-[#0088cc] hover:from-[#00ffff] hover:to-[#00ffff] shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex h-[57px] items-center justify-center px-[32px] rounded-full border-none outline-none">
                            <span className="font-['Manrope'] font-bold text-[#111] text-[16px] tracking-[0.5px]">
                                Our Services
                            </span>
                        </button>
                        <button className="bg-transparent border-2 border-[#00ffff] hover:bg-[rgba(0,255,255,0.1)] transition-colors duration-300 flex h-[57px] items-center justify-center px-[32px] rounded-full outline-none">
                            <span className="font-['Manrope'] font-bold text-white text-[16px] tracking-[0.5px]">
                                Our Products
                            </span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};
