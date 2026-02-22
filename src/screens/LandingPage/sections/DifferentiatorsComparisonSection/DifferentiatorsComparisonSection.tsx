import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const comparisonData = [
  {
    category: "Speed",
    mobrio: "MVPs & migrations shipped fast with clear milestones",
    others: "3–6 months",
    freelancers: "No fixed timelines",
  },
  {
    category: "Mindset",
    mobrio: "Acts like your internal team",
    others: "Delivery vendor mindset",
    freelancers: "Task executor mindset",
  },
  {
    category: "Communication",
    mobrio: "Direct async updates with engineers",
    others: "Weekly formal status calls",
    freelancers: "Distorted availability",
  },
  {
    category: "Quality Assurance",
    mobrio: "Testing integrated into daily workflow",
    others: "Separate QA phase or extra cost",
    freelancers: "Minimal or usually skipped",
  },
  {
    category: "Post Launch",
    mobrio: "Structured support & stabilization (upto 45 days)",
    others: "Costly maintenance contracts",
    freelancers: "Pay‑per‑fix",
  },
];

export const DifferentiatorsComparisonSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6 mb-12">
          <h2 className="flex items-center justify-center gap-2 [text-shadow:0px_0px_4px_#00000040] [font-family:'Manrope',Helvetica] font-extrabold text-white text-5xl text-center tracking-[0.48px] leading-normal">
            <span>What Makes Us</span>
            <span className="[text-shadow:0px_0px_20px_#00ffff66] text-[#00ffff]">
              Different
            </span>
          </h2>
          <p className="[font-family:'Manrope',Helvetica] font-normal text-gray-400 text-xl text-center tracking-[-0.20px] leading-normal">
            We're not your typical consultancy. Here is what sets us apart.
          </p>
        </div>

        <Card className="w-full max-w-[1120px] mx-auto rounded-3xl border border-solid border-[#333333] shadow-[0px_20px_40px_#00000066,0px_0px_30px_#00ffff1a,inset_0px_1px_0px_#ffffff1a] bg-transparent">
          <CardContent className="p-0">
            <div className="grid grid-cols-4 w-full">
              <div className="flex items-center justify-center p-8 border-r border-b border-[#333333] min-h-[100px]">
                <span className="[font-family:'Space_Grotesk',Helvetica] font-bold text-white text-lg text-center tracking-[0] leading-normal">
                  Category
                </span>
              </div>
              <div className="flex flex-col items-start justify-center p-8 bg-[#00ffff05] border-r border-b border-[#333333] min-h-[100px] group cursor-pointer transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-cyan-400/10 hover:shadow-[0_0_40px_rgba(0,255,255,0.6)]">
               c
                <span className="[font-family:'Manrope',Helvetica] font-extrabold text-[#00ffff] text-lg tracking-[0] leading-normal">
                  BEST VALUE  <br/>
                  Mobrio Studio
                </span>
              </div>
              <div className="flex items-center justify-center p-8 border-r border-b border-[#333333] min-h-[100px]">
                <span className="[font-family:'Space_Grotesk',Helvetica] font-bold text-white text-lg text-center tracking-[0] leading-normal">
                  Other&nbsp;&nbsp;Consultancies
                </span>
              </div>
              <div className="flex items-center justify-center p-8 border-b border-[#333333] min-h-[100px]">
                <span className="[font-family:'Space_Grotesk',Helvetica] font-bold text-white text-lg text-center tracking-[0] leading-normal">
                  Random Freelancers
                </span>
              </div>

              {comparisonData.map((row, index) => (
                <>
                  <div
                    key={`category-${index}`}
                    className="flex items-center justify-center p-8 border-r border-b border-[#333333] min-h-[100px]"
                  >
                    <span className="[font-family:'Manrope',Helvetica] font-semibold text-[#888888] text-base text-center tracking-[0] leading-normal">
                      {row.category}
                    </span>
                  </div>
                  <div
                    key={`mobrio-${index}`}
                    className="flex items-start justify-center p-8 bg-[#00ffff05] border-r border-b border-[#333333] min-h-[100px] cursor-pointer transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-cyan-400/10 hover:shadow-[0_0_40px_rgba(0,255,255,0.6)]"
                  >
                    <span className="[font-family:'Manrope',Helvetica] font-semibold text-[#ffffffcc] text-base text-left tracking-[0] leading-normal">
                      {row.mobrio}
                    </span>
                  </div>
                  <div
                    key={`others-${index}`}
                    className="flex items-center justify-center p-8 border-r border-b border-[#333333] min-h-[100px]"
                  >
                    <span className="[font-family:'Manrope',Helvetica] font-medium text-[#999999] text-base text-center tracking-[0] leading-normal">
                      {row.others}
                    </span>
                  </div>
                  <div
                    key={`freelancers-${index}`}
                    className={`flex items-center justify-center p-8 ${index === comparisonData.length - 1 ? "" : "border-b"} ${index === comparisonData.length - 1 ? "" : "border-r"} border-[#333333] min-h-[100px]`}
                  >
                    <span className="[font-family:'Manrope',Helvetica] font-medium text-[#999999] text-base text-center tracking-[0] leading-normal">
                      {row.freelancers}
                    </span>
                  </div>
                </>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
