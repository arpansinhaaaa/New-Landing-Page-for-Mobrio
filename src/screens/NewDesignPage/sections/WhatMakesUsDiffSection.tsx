export const WhatMakesUsDiffSection = (): JSX.Element => {
    return (
        <div className="relative w-full h-auto md:h-[837px] bg-[#111] overflow-hidden flex flex-col items-center justify-center py-20 md:py-0 border-t border-[rgba(255,255,255,0.05)]">
            <h2 className="font-['Manrope'] font-extrabold text-[32px] md:text-[48px] text-white text-center text-shadow-[0px_0px_4px_rgba(0,0,0,0.25)] tracking-[0.48px] leading-tight mb-2 md:mb-4 px-4">
                What Makes Us <span className="text-[#0ff] text-shadow-[0px_0px_20px_rgba(0,255,255,0.4)]">Different</span>
            </h2>
            <p className="font-['Manrope'] font-normal text-[#9ca3af] text-[16px] md:text-[20px] text-center tracking-[-0.2px] mb-12 md:mb-16 px-4">
                We're not your typical consultancy. Here is what sets us apart.
            </p>

            <div className="w-full max-w-[1120px] overflow-x-auto px-4 md:px-0 scrollbar-hide">
                <div className="border border-[#333] border-solid grid grid-cols-4 h-auto md:h-[600px] min-w-[800px] rounded-[24px] shadow-[0px_0px_30px_0px_rgba(0,255,255,0.1),0px_20px_40px_0px_rgba(0,0,0,0.4)] bg-[#111] relative">

                    {/* Row 1: Headers */}
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#888] text-[16px] text-center whitespace-nowrap w-full">
                            <p className="leading-[normal]">Category</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.02)] border-[#333] border-b border-r border-solid content-stretch flex flex-col gap-[10px] items-center justify-center min-h-[100px] p-[32px] relative self-start shrink-0 text-[#0ff] whitespace-nowrap">
                        <p className="font-['Manrope'] font-bold text-[14px] leading-[normal] text-center">BEST VALUE</p>
                        <p className="font-['Manrope'] font-extrabold text-[18px] leading-[normal] text-center">Mobrio Studio</p>
                    </div>
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-bold justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center whitespace-nowrap w-full">
                            <p className="leading-[normal] whitespace-pre">{`Other  Consultancies`}</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-bold justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center whitespace-nowrap w-full">
                            <p className="leading-[normal]">Random Freelancers</p>
                        </div>
                    </div>

                    {/* Row 2: Speed */}
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#888] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Speed</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.08)] border-[rgba(0,255,255,0.1)] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap w-full items-center">
                            <p className="mb-0 text-center">MVPs & migrations shipped</p>
                            <p className="text-center">fast with clear milestones</p>
                        </div>
                        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_10px_0px_rgba(0,255,255,0.15)]" />
                    </div>
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center whitespace-nowrap w-full">
                            <p className="leading-[normal]">{`3–6 months `}</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center whitespace-nowrap w-full">
                            <p className="leading-[normal]">No fixed timelines</p>
                        </div>
                    </div>

                    {/* Row 3: Mindset */}
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] opacity-75 relative shrink-0 text-[#888] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Mindset</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.02)] border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] whitespace-nowrap w-full items-center">
                            <p className="mb-0 text-center">Acts like your internal team</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Delivery vendor mindset</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal] whitespace-pre">{`Task executor  mindset`}</p>
                        </div>
                    </div>

                    {/* Row 4: Communication */}
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#888] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Communication</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.02)] border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-full items-center">
                            <p className="mb-0 text-center">Direct async updates with</p>
                            <p className="text-center">engineers</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Weekly formal status calls</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Distorted availability</p>
                        </div>
                    </div>

                    {/* Row 5: Quality Assurance */}
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#888] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Quality Assurance</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.02)] border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-full items-center">
                            <p className="mb-0 text-center">Testing integrated into daily</p>
                            <p className="text-center">workflow</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[normal] relative shrink-0 text-[#999] text-[16px] w-full items-center">
                            <p className="mb-0 text-center">{`Separate QA phase or `}</p>
                            <p className="text-center">extra cost</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-b border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Minimal or usually skipped</p>
                        </div>
                    </div>

                    {/* Row 6: Post Launch */}
                    <div className="border-[#333] border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#888] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Post Launch</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(0,255,255,0.02)] border-[#333] border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-semibold justify-center leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-full items-center">
                            <p className="mb-0 text-center">Structured support &</p>
                            <p className="text-center">stabilization (upto 45 days)</p>
                        </div>
                    </div>
                    <div className="border-[#333] border-r border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Costly maintenance contracts</p>
                        </div>
                    </div>
                    <div className="border-0 border-solid content-stretch flex items-center min-h-[100px] p-[32px] relative self-start shrink-0">
                        <div className="flex flex-col font-['Manrope'] font-medium justify-center leading-[0] relative shrink-0 text-[#999] text-[16px] text-center w-full">
                            <p className="leading-[normal]">Pay‑per‑fix</p>
                        </div>
                    </div>

                    <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]" />
                </div>
            </div>
        </div>
    );
};
