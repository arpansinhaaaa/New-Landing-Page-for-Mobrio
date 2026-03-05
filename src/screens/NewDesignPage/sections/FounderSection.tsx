export const FounderSection = (): JSX.Element => {
    return (
        <div className="relative w-full h-[620px] bg-gradient-to-b from-[#222] via-[#050505] to-[rgba(34,34,34,0)] overflow-hidden flex justify-center border-t border-[rgba(255,255,255,0.05)] pt-20">
            {/* Background Text Overlay */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-center pointer-events-none select-none z-0">
                <h2 className="font-['Impact'] text-[20vw] md:text-[285px] text-[rgba(109,109,109,0.1)] tracking-[42.75px] whitespace-nowrap opacity-50">
                    FOUNDER
                </h2>
            </div>

            <div className="relative z-10 w-[1440px] px-8 h-full">
                {/* Meet Our Title */}
                <h3 className="absolute left-[calc(50%-622px)] top-[76px] font-['Manrope'] font-extrabold text-[48px] text-white tracking-[1.92px] leading-[24px] uppercase h-[54px] flex items-center">
                    Meet Our
                </h3>

                {/* Left Column - Stats & CTA */}
                <div className="absolute left-[89px] top-[381px] flex gap-[32px] w-[295px] h-[43px]">
                    <div className="flex flex-col text-center">
                        <div className="font-['Manrope'] font-bold text-white text-[36px] tracking-[1.44px] uppercase leading-[1.2]">13+</div>
                        <div className="font-['Manrope'] font-semibold text-[#808080] text-[12px] tracking-[0.48px] uppercase mt-2 w-[71px]">Years Exp</div>
                    </div>
                    <div className="flex flex-col text-center">
                        <div className="font-['Manrope'] font-bold text-white text-[36px] tracking-[1.44px] uppercase leading-[1.2]">6+</div>
                        <div className="font-['Manrope'] font-semibold text-[#808080] text-[12px] tracking-[0.48px] uppercase mt-2 w-[71px]">UNICORNS</div>
                    </div>
                    <div className="flex flex-col text-center">
                        <div className="font-['Manrope'] font-bold text-white text-[36px] tracking-[1.44px] uppercase leading-[1.2]">1+</div>
                        <div className="font-['Manrope'] font-semibold text-[#808080] text-[12px] tracking-[0.48px] uppercase mt-2 w-[120px]">BOOKS AUTHORED</div>
                    </div>
                </div>

                <div className="absolute left-[calc(50%-464.5px)] top-[492px] w-[317px] h-[64px] group cursor-pointer hover:bg-white transition-colors duration-300 rounded-[30px] bg-[#0ff] flex items-center justify-center">
                    <span className="font-['Manrope'] font-bold text-[#121212] text-[18px] tracking-[0.72px] uppercase leading-[24px]">Book A Founder’s Call</span>
                </div>

                {/* Center Space for Image */}
                <div className="absolute left-[626px] top-[395px] w-[174.5px] h-[216.5px]">
                    <img alt="" className="w-full h-full block max-w-none" src="/images/cd0e9cba35b1d4ec2ca16a2d9c4c4af7ef242137.svg" />
                </div>

                <div className="absolute contents left-[488px] top-[75px]">
                    <div
                        className="absolute h-[411.468px] left-[483.98px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.021px_-111.192px] mask-size-[524px_510px] top-[186.19px] w-[532.042px]"
                        style={{ maskImage: `url('/images/669ce563fb7edc6ec4f8147a442e936990330069.svg')`, WebkitMaskImage: `url('/images/669ce563fb7edc6ec4f8147a442e936990330069.svg')` }}
                    >
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                                alt="Rivu Chakraborty"
                                className="absolute h-[150.09%] left-0 max-w-none top-0 w-full object-cover grayscale contrast-105 brightness-110"
                                src="/images/image.png"
                                style={{ filter: "grayscale(100%) contrast(1.1) brightness(1.1)" }}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column - Bio */}
                <div className="absolute left-[1054px] top-[411px] w-[292px] -translate-y-1/2 flex justify-end">
                    <h4 className="font-['Manrope'] font-bold text-white text-[32px] tracking-[1.28px] leading-[24px] text-right">
                        Rivu Chakraborty
                    </h4>
                </div>
                <div className="absolute left-[946px] top-[510.5px] w-[400px] h-[113px] -translate-y-1/2 flex justify-end">
                    <p className="font-['Manrope'] font-normal text-[#b0b0b0] text-[16px] tracking-[0.64px] leading-[1.6] text-right">
                        Former Mobile Platform & DevX lead at JioCinema/JioHotstar. Founded Mobrio Studio to help startups fix, modernize, and scale mobile apps with senior engineering leadership and AI-driven efficiency.
                    </p>
                </div>
            </div>
        </div>
    );
};
