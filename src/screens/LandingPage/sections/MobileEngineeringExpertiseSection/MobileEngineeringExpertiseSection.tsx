import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ServiceCard from "../../../../components/ServiceCard";
import { useState, useRef } from "react";

import "swiper/swiper-bundle.css";

// Add CSS animation for smart animate
const style = document.createElement('style');
style.textContent = `
  @keyframes smart-animate {
    0% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.1) rotate(180deg); }
    100% { transform: scale(1) rotate(360deg); }
  }
`;
document.head.appendChild(style);

const expertiseList = [
  {
    title: "KMP Migration",
    description: "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
    image: "/images/mobike_Expertise/001.png",
  },
  {
    title: " AI Integration",
    description: "Embed on-device AI to enhance user experience and automate complex workflows in real-time.",
    image: "/images/mobike_Expertise/2.png",
  },
  {
    title: "Performance & Stability",
    description: "Seamlessly transition to Kotlin Multiplatform to unify your mobile development efforts.",
    image: "/images/mobike_Expertise/3.png",
  },
  {
    title: "MVP & Feature Development",
    description: "Rapidly build and launch MVPs & new features with speed and engineering excellence.",
    image: "/images/mobike_Expertise/4.png",
  },
  {
    title: "Compose Migration",
    description: "Migrate from XML to Jetpack Compose for scalable, reliable UI architecture.",
    image: "/images/mobike_Expertise/5.png",
  },
  {
    title: "Team Mentoring",
    description: "Upskill your mobile team to unlock their full potential and accelerate delivery.",
    image: "/images/mobike_Expertise/6.png",
  },
  {
    title: "Legacy Code Refactoring",
    description: "Modernize your codebase for improved performance, scalability & maintainability.",
    image: "/images/mobike_Expertise/7.png",
  },
  {
    title: "AI-augmented Workflows",
    description: "Leverage AI to enhance your development process, from code generation to testing.",
    image: "/images/mobike_Expertise/8.png",
  },
  {
    title: "CI/CD & Release",
    description: "Automate your release pipelines for faster, more reliable deployments.",
    image: "/images/mobike_Expertise/9.png",
  },
];

export const MobileEngineeringExpertiseSection = (): JSX.Element => {
  const [isAnimating, setIsAnimating] = useState(false);
  const swiperRef = useRef<any>(null);

  const handleNavClick = (direction: 'prev' | 'next') => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
    
    console.log('Button clicked:', direction);
    console.log('Swiper ref:', swiperRef.current);
    
    if (swiperRef.current && swiperRef.current.swiper) {
      console.log('Calling swiper method');
      if (direction === 'prev') {
        swiperRef.current.swiper.slidePrev();
      } else if (direction === 'next') {
        swiperRef.current.swiper.slideNext();
      }
    } else if (swiperRef.current) {
      console.log('Direct swiper access');
      if (direction === 'prev') {
        swiperRef.current.slidePrev();
      } else if (direction === 'next') {
        swiperRef.current.slideNext();
      }
    }
  };

  return (
    <section className="relative w-full overflow-hidden pt-16 pb-0 px-4">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        alt="Frame"
        src="/frame-421.svg"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center gap-6 mb-12">
          <h2 className="flex items-center justify-center gap-2 [text-shadow:0px_0px_4px_#00000040] [font-family:'Manrope',Helvetica] font-extrabold text-white text-5xl text-center tracking-[0.48px] leading-normal">
            <span>How We Help Mobile</span>
            <span className="[text-shadow:0px_0px_20px_#00ffff66] text-[#00ffff]">
              Teams Scale
            </span>
          </h2>

          <p className="[font-family:'Manrope',Helvetica] font-normal text-gray-400 text-xl text-center tracking-[-0.20px] leading-normal">
            Specialized solutions for every stage of the application lifecycle, from  <br/> legacy refactoring to multiplatform architecture.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="relative px-4 sm:px-6 lg:px-20" style={{ paddingTop: '0px', height: 'clamp(300px, 60vh, 400px)' }}>
          {/* Custom Navigation Buttons - Hidden on mobile */}
          <button
            onClick={() => handleNavClick('next')}
            className="absolute z-50 flex items-center justify-center hidden lg:flex"
            style={{
              width: '50px',
              height: '50px',
              top: 'clamp(100px, 25%, 129px)',
              left: 'clamp(20px, 5vw, 1100px)',
              opacity: '1',
              transform: 'rotate(180deg)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <img
              src="/images/arraow.png"
              alt="Next"
              style={{
                width: '100%',
                height: '100%',
                animation: isAnimating ? 'smart-animate 600ms ease-out' : 'none',
              }}
            />
          </button>

          <button
            onClick={() => handleNavClick('prev')}
            className="absolute z-50 flex items-center justify-center hidden lg:flex"
            style={{
              width: '50px',
              height: '50px',
              top: 'clamp(100px, 25%, 129px)',
              right: 'clamp(20px, 5vw, 1100px)',
              opacity: '1',
              transform: 'rotate(0deg)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <img
              src="/images/arraow.png"
              alt="Previous"
              style={{
                width: '100%',
                height: '100%',
                animation: isAnimating ? 'smart-animate 600ms ease-out' : 'none',
              }}
            />
          </button>

          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination]}
            spaceBetween={100}
            slidesPerView={1}
            centeredSlides={false}
            navigation={false}
            pagination={{ 
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 3
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 40,
              },
              480: {
                slidesPerView: 1.5,
                spaceBetween: 70,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 100,
              },
              768: {
                slidesPerView: 2.5,
                spaceBetween: 130,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 160,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 180,
              },
            }}
            className="pb-12 sm:pb-16"
            style={{ height: '100%' }}
          >
            {expertiseList.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center">
                  <ServiceCard
                    title={item.title}
                    description={item.description}
                    icon={
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                      />
                    }
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

    </section>
  );
};