export const FloatingCTASection = (): JSX.Element => {
    return (
        <div className="relative w-full py-20 bg-[#0b0f14] flex justify-center mt-32">
            <div
                className="w-full max-w-[1280px] h-[432px] rounded-[30px] overflow-hidden flex flex-col items-center justify-center relative shadow-[0px_40px_80px_-20px_rgba(0,0,0,0.18)]"
                style={{
                    backgroundImage: "linear-gradient(rgba(42, 42, 42, 0) 0%, rgba(0, 255, 255, 0.17) 100%), linear-gradient(90deg, rgb(42, 42, 42) 0%, rgb(42, 42, 42) 100%)"
                }}
            >
                <div className="absolute top-[124px] flex flex-col font-['Manrope'] font-extrabold text-[48px] text-center text-white leading-[60px] whitespace-nowrap z-10">
                    <p className="mb-0">Ready to take your product</p>
                </div>
                <div className="absolute top-[154px] flex items-center justify-center font-['Manrope'] font-extrabold text-[48px] text-center leading-[60px] whitespace-nowrap z-10 w-full">
                    <span className="text-white mr-2">to the</span>
                    <span className="text-[#0ff] text-shadow-[0px_0px_20px_rgba(0,255,255,0.4)]">next level?</span>
                </div>

                <div className="absolute top-[237px] font-['Manrope'] font-normal text-[#9ca3af] text-[20px] text-center leading-[60px] whitespace-nowrap z-10">
                    <p>Get in touch today and let's build something extraordinary together.</p>
                </div>

                <div className="absolute top-[298px] w-[622px] bg-[#222] h-[70px] rounded-[30px] z-10" />

                <div className="absolute top-[333px] left-[calc(50%-180px)] -translate-y-1/2 font-['Manrope'] font-medium text-[#888] text-[20px] leading-[20px] whitespace-nowrap z-20 pointer-events-none">
                    Enter your email
                </div>

                <input
                    type="email"
                    className="absolute top-[298px] left-[calc(50%-311px)] w-[400px] h-[70px] bg-transparent border-none outline-none text-white font-['Manrope'] text-[20px] px-[50px] z-20"
                />

                <div className="absolute top-[310px] left-[calc(50%+160px)] z-20">
                    <div className="bg-white hover:bg-gray-200 cursor-pointer transition-colors duration-300 flex h-[47px] w-[144px] items-center justify-center px-[97px] py-[10px] rounded-[30px]">
                        <span className="font-['Manrope'] font-semibold text-black text-[15px] whitespace-nowrap">
                            Get Started
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
