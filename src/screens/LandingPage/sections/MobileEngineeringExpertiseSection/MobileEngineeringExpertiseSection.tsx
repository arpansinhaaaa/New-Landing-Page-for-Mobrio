import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const expertiseCards = [
  {
    title: "KMP Migration",
    description:
      "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
    icon: "/image-2.png",
    iconPosition: { top: "top-[5px]", left: "left-0.5" },
  },
  {
    title: "AI Integration",
    description:
      "Embed on-device AI to enhance user experience and automate complex workflows in real-time.",
    icon: "/image-3.png",
    iconPosition: { top: "top-[50px]", left: "left-[470px]" },
  },
  {
    title: "Performance & Stability",
    description:
      "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
    icon: "/image-4.png",
    iconPosition: { top: "top-12", left: "left-[812px]" },
  },
  {
    title: "MVP & Feature Development",
    description:
      "Rapidly build and launch MVPs & new features with speed and engineering excellence.",
    icon: "/image-5.png",
    iconPosition: { top: "top-[50px]", left: "left-[1155px]" },
  },
  {
    title: "Compose Migration",
    description:
      "Migrate from XML to Jetpack Compose for scalable, reliable UI architecture.",
    icon: "/image-6.png",
    iconPosition: { top: "top-[46px]", left: "left-[1502px]" },
  },
  {
    title: "Team Mentoring",
    description:
      "Upskill your mobile team to unlock their full potential and accelerate delivery.",
    icon: "/image-7.png",
    iconPosition: { top: "top-12", left: "left-[1844px]" },
  },
  {
    title: "Legacy Code Refactoring",
    description:
      "Modernize your codebase for improved performance, scalability & maintainability.",
    icon: "/image-10.png",
    iconPosition: { top: "top-[50px]", left: "left-[2187px]" },
  },
  {
    title: "AI-augmented Workflows",
    description:
      "Leverage AI to enhance your development process, from code generation to testing.",
    icon: "/image-8.png",
    iconPosition: { top: "top-12", left: "left-[2527px]" },
  },
  {
    title: "CI/CD & Release",
    description:
      "Automate your release pipelines for faster, more reliable deployments.",
    icon: "/image-9.png",
    iconPosition: { top: "top-14", left: "left-[2873px]" },
  },
];

const paginationDots = [
  { active: true, left: "left-[calc(50.00%_-_29px)]" },
  { active: false, left: "left-[calc(50.00%_-_13px)]" },
  { active: false, left: "left-[calc(50.00%_+_3px)]" },
  { active: false, left: "left-[calc(50.00%_+_19px)]" },
  { active: false, left: "left-[calc(50.00%_+_35px)]" },
  { active: false, left: "left-[calc(50.00%_+_51px)]" },
  { active: false, left: "left-[calc(50.00%_+_67px)]" },
];

export const MobileEngineeringExpertiseSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[26px] px-14 py-[21px] relative rounded-xl bg-[linear-gradient(180deg,rgba(34,34,34,1)_0%,rgba(18,18,18,1)_50%,rgba(34,34,34,0.5)_100%)]">
      <div className="relative w-full max-w-[600px] h-[152px]">
        <h2 className="absolute top-[-5px] left-[calc(50.00%_-_398px)] h-[50px] flex items-center justify-center [font-family:'Manrope',Helvetica] font-extrabold text-white text-5xl text-center tracking-[0.48px] leading-[50px] whitespace-nowrap">
          How We Help Mobile Teams
        </h2>

        <p className="absolute top-[73px] left-[calc(50.00%_-_300px)] w-[600px] h-[51px] flex items-center justify-center [font-family:'Manrope',Helvetica] font-normal text-gray-400 text-lg text-center tracking-[0.18px] leading-[30px]">
          Specialized solutions for every stage of the application lifecycle,
          from legacy refactoring to multiplatform architecture.
        </p>

        <span className="absolute top-[-5px] left-[calc(50.00%_+_261px)] h-[50px] flex items-center justify-center [text-shadow:0px_0px_20px_#00ffff66] [font-family:'Manrope',Helvetica] font-extrabold text-[#00ffff] text-5xl text-center tracking-[0.48px] leading-[50px] whitespace-nowrap">
          Scale
        </span>
      </div>

      <div className="relative w-full h-[393px]">
        <div className="absolute top-0 left-[calc(50.00%_-_639px)] w-[1278px] h-[323px] overflow-hidden overflow-x-scroll">
          {expertiseCards.map((card, index) => (
            <Card
              key={index}
              className={`${index === 0 ? "left-0" : `left-[${343 * index}px]`} flex flex-col w-[293px] h-[323px] items-center gap-[22px] px-9 py-[43px] absolute top-0 rounded-3xl overflow-hidden border border-solid border-[#333333] shadow-[inset_0px_-15px_40px_#00ffff33] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,255,255,0.2)_100%),linear-gradient(0deg,rgba(10,10,10,1)_0%,rgba(10,10,10,1)_100%)]`}
            >
              <CardContent className="flex flex-col items-center gap-[22px] p-0">
                <div className="relative w-[50px] h-[50px] bg-[#00ffff33] rounded-[25px] blur-[12.5px]">
                  {index === 0 && (
                    <img
                      className="absolute top-[5px] left-0.5 w-[42px] h-[41px]"
                      alt="Icon"
                      src={card.icon}
                    />
                  )}
                </div>

                <h3 className="relative flex items-center justify-center w-[293px] h-5 ml-[-36.00px] mr-[-36.00px] [font-family:'Manrope',Helvetica] font-bold text-white text-[19px] text-center tracking-[0] leading-5 whitespace-nowrap">
                  {card.title}
                </h3>

                <p className="relative flex items-center justify-center w-[237px] ml-[-8.00px] mr-[-8.00px] [font-family:'Manrope',Helvetica] font-normal text-[#bbbbbb] text-[15px] text-center tracking-[0] leading-5">
                  {card.description}
                </p>

                <Button className="w-36 h-[41px] bg-white hover:bg-gray-100 text-black rounded-[100px] [font-family:'Manrope',Helvetica] font-semibold text-[15px]">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}

          <img
            className="absolute top-[50px] left-[470px] w-[39px] h-[39px] object-cover"
            alt="Icon"
            src="/image-3.png"
          />

          <img
            className="absolute top-12 left-[812px] w-10 h-10 object-cover"
            alt="Icon"
            src="/image-4.png"
          />

          <img
            className="absolute top-[50px] left-[1155px] w-10 h-10 object-cover"
            alt="Icon"
            src="/image-5.png"
          />

          <img
            className="absolute top-[46px] left-[1502px] w-[33px] h-[50px] object-cover"
            alt="Icon"
            src="/image-6.png"
          />

          <img
            className="absolute top-12 left-[1844px] w-[35px] h-[52px] object-cover"
            alt="Icon"
            src="/image-7.png"
          />

          <img
            className="absolute top-[50px] left-[2187px] w-10 h-10 object-cover"
            alt="Icon"
            src="/image-10.png"
          />

          <img
            className="absolute top-12 left-[2527px] w-10 h-10 object-cover"
            alt="Icon"
            src="/image-8.png"
          />

          <img
            className="absolute top-14 left-[2873px] w-[34px] h-[34px] object-cover"
            alt="Icon"
            src="/image-9.png"
          />
        </div>

        <div className="absolute top-[383px] left-[calc(50.00%_-_29px)] w-[58px] h-2.5 flex gap-4">
          {paginationDots.map((dot, index) => (
            <div
              key={index}
              className={`absolute top-0 ${dot.left} w-2.5 h-2.5 rounded-[5px] ${
                dot.active ? "bg-white" : "bg-[#808080]"
              }`}
            />
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-[129px] left-[1278px] w-[50px] h-[50px] rounded-full"
        >
          <ChevronRightIcon className="w-6 h-6 text-white" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-[132px] left-0 w-[50px] h-[50px] rounded-full"
        >
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </Button>
      </div>
    </section>
  );
};
