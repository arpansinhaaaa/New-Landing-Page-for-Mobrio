
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";

const expertiseList = [
  {
    title: "KMP Migration",
    description: "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
    image: "/images/solutions/1.jpeg",
  },
  {
    
    image: "/images/solutions/2.jpeg",
  },
  {
    title: "Performance & Stability",
    description: "Ensure your app runs smoothly and reliably across devices.",
    image: "/images/solutions/3.jpeg",
  },
  {
    title: "MVP & Feature Development",
    description: "Rapidly build and launch MVPs & new features with speed and engineering excellence.",
    image: "/images/solutions/4.jpeg",
  },
  {
    title: "Compose Migration",
    description: "Migrate from XML to Jetpack Compose for scalable, reliable UI architecture.",
    image: "/images/solutions/5.jpeg",
  },
  {
    title: "Team Mentoring",
    description: "Upskill your mobile team to unlock their full potential and accelerate delivery.",
    image: "/images/solutions/6.jpeg",
  },
  {
    title: "Legacy Code Refactoring",
    description: "Modernize your codebase for improved performance, scalability & maintainability.",
    image: "/images/solutions/7.jpeg",
  },
  {
    title: "AI-augmented Workflows",
    description: "Leverage AI to enhance your development process, from code generation to testing.",
    image: "/images/solutions/8.jpeg",
  },
];

export const MobileEngineeringExpertiseSection = (): JSX.Element => {
  // Carousel state
  const [activeIndex, setActiveIndex] = React.useState(0);
  const cardsPerPage = 4;
  const totalPages = Math.ceil(expertiseList.length / cardsPerPage);
  return (
    <section className="flex flex-col w-full items-center gap-10 px-14 py-12 rounded-xl">
      <div className="w-full max-w-[800px] text-center mb-8">
        <h2 className="flex flex-row flex-wrap items-center justify-center gap-2 [text-shadow:0px_0px_4px_#00000040] [font-family:'Manrope',Helvetica] font-extrabold text-white text-5xl text-center tracking-[0.48px] leading-normal mb-2">
          <span>How We Help Mobile </span>
          <span className="[text-shadow:0px_0px_20px_#00ffff66] text-[#00ffff] ml-2">Scale</span>
        </h2>
        <p className="[font-family:'Manrope',Helvetica] font-normal text-gray-400 text-xl text-center tracking-[-0.20px] leading-normal">
          Specialized solutions for every stage of the application lifecycle, from legacy refactoring to multiplatform architecture.
        </p>
      </div>
      <div className="w-full flex flex-wrap justify-center gap-8">
        {expertiseList.map((item, idx) => (
          <div key={idx} className="w-[280px] h-[340px] rounded-3xl overflow-hidden flex items-center justify-center bg-black">
            <img src={item.image} alt={`Solution ${idx + 1}`} className="object-contain w-full h-full" />
          </div>
        ))}
      </div>
    </section>
  );
}