"use client";

import { useRef, useState, createContext, useContext, useEffect } from "react";

const stats = [
  { value: 13, label: "YEARS EXP" },
  { value: 6, label: "UNICORNS" },
  { value: 3, label: "BOOKS AUTHORED" },
];

// Create context for coordinating animation across all stats
const StatsAnimationContext = createContext<{
  triggerAnimation: () => void;
  hasAnimated: boolean;
}>({
  triggerAnimation: () => {},
  hasAnimated: false,
});

function StatsProvider({ children }: { children: React.ReactNode }) {
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const triggerAnimation = () => {
    if (!hasAnimated) {
      setHasAnimated(true);
    }
  };

  return (
    <StatsAnimationContext.Provider value={{ triggerAnimation, hasAnimated }}>
      {children}
    </StatsAnimationContext.Provider>
  );
}

function AnimatedStat({ value, label }: { value: number; label: string }) {
  const [displayValue, setDisplayValue] = useState(1);
  const statRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const { triggerAnimation, hasAnimated } = useContext(StatsAnimationContext);

  const handleMouseEnter = () => {
    triggerAnimation();
  };

  const animateValue = (start: number, end: number, duration: number) => {
    const startTime = Date.now();
    
    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out effect: start fast, slow down near the end
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(start + (end - start) * easeOut);
      
      // Update DOM text efficiently
      setDisplayValue(currentValue);
      
      // Stop when complete
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        animationRef.current = null;
        console.log('Animation completed for:', label, 'final value:', currentValue);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  // Start animation when global state changes
  useEffect(() => {
    if (hasAnimated && displayValue === 1) {
      animateValue(1, value, 800); // Faster animation: 800ms
    }
  }, [hasAnimated, value, displayValue]);

  return (
    <div 
      ref={statRef} 
      className="stat flex flex-col items-start cursor-pointer"
      onMouseEnter={handleMouseEnter}
    >
      <div className="flex items-baseline">
        <span 
          className="font-black text-white leading-none"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "800",
          }}
        >
          {displayValue}
        </span>
        <span 
          className="font-black text-white leading-none ml-1"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "800",
          }}
        >
          +
        </span>
      </div>
      <span 
        className="text-white/50 uppercase tracking-wider"
        style={{
          fontSize: "clamp(0.6rem, 1.2vw, 0.75rem)",
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function FounderSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden mx-auto"
      style={{
        width: '100%',
        maxWidth: '1440px',
        height: 'auto',
        background: 'linear-gradient(180deg, #222222 0%, #050505 30%, rgba(34, 34, 34, 0) 100%)',
        position: 'relative',
        left: '0',
        transform: 'none'
      }}
    >
      {/* Giant FOUNDER watermark */}
      <div 
        className="absolute pointer-events-none select-none"
        style={{
          width: '1323px',
          height: '250px',
          top: '102px',
          left: '87px',
          opacity: 1,
          fontFamily: 'Impact',
          fontWeight: '400',
          fontSize: '325px',
          lineHeight: '304px',
          letterSpacing: '85%',
          color: '#6D6D6D33',
          display: 'flex',
          alignItems: 'center',
          verticalAlign: 'middle'
        }}
      >
        FOUNDER
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Meet Our heading */}
        <h2 
          className="absolute"
          style={{
            width: '363px',
            height: '54px',
            top: '49px',
            left: '98px',
            opacity: 1,
            fontFamily: 'Manrope',
            fontWeight: '800',
            fontSize: '48px',
            lineHeight: '24px',
            letterSpacing: '4%',
            verticalAlign: 'middle',
            textTransform: 'capitalize',
            color: '#FFFFFF'
          }}
        >
          Meet Our
        </h2>

        {/* Three column layout */}
        <div className="relative" style={{ minHeight: '600px' }}>
          
          {/* LEFT: Empty space (stats moved to bottom) */}
          <div 
            className="absolute flex flex-col items-start gap-12"
            style={{
              top: '150px',
              left: '98px'
            }}
          >
          </div>

          {/* CENTER: Founder Image */}
          <div 
            className="absolute"
            style={{
              width: '532.0419921875px',
              height: '411.4680480957031px',
              top: '186.19px',
              left: '483.98px',
              opacity: 1
            }}
          >
            <img
              src="/images/image.png"
              alt="Rivu Chakraborty"
              className="w-full h-full object-contain grayscale contrast-105 brightness-110"
              style={{
                filter: "grayscale(100%) contrast(1.1) brightness(1.1)",
              }}
            />
          </div>

          {/* RIGHT: Name + Bio */}
          <div 
            className="absolute flex flex-col items-end gap-6"
            style={{
              top: '391px',
              right: '98px'
            }}
          >
            <h3 
              className="text-right"
              style={{
                width: '292px',
                height: '40px',
                opacity: 1,
                fontFamily: 'Manrope',
                fontWeight: '700',
                fontSize: '32px',
                lineHeight: '24px',
                letterSpacing: '4%',
                textAlign: 'right',
                verticalAlign: 'middle',
                color: '#FFFFFF'
              }}
            >
              Rivu Chakraborty
            </h3>
            <p 
              className="text-right"
              style={{
                width: '367px',
                height: '113px',
                opacity: 1,
                fontFamily: 'Manrope',
                fontWeight: '400',
                fontSize: '16px',
                lineHeight: '160%',
                letterSpacing: '4%',
                textAlign: 'right',
                verticalAlign: 'middle',
                color: '#B0B0B0'
              }}
            >
              Former Mobile Platform &amp; DevX lead at JioCinema/JioHotstar.
              Founded Mobrio Studio to help startups fix, modernize, and scale
              mobile apps with senior engineering leadership and AI-driven
              efficiency.
            </p>
          </div>

        </div>

        {/* BOTTOM: Stats + CTA */}
        <StatsProvider>
          <div 
            className="absolute flex flex-col items-start gap-6"
            style={{
              bottom: '100px',
              left: '90px',
              width: '367px',
              height: '177px'
            }}
          >
            {/* Stats */}
            <div className="flex gap-8">
              {stats.map((stat, i) => (
                <AnimatedStat key={i} value={stat.value} label={stat.label} />
              ))}
            </div>

            {/* CTA Button */}
            <button 
              className="inline-flex items-center gap-3 text-black font-bold text-sm tracking-wider px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap"
              style={{
                fontFamily: 'Manrope',
                fontWeight: '600',
                background: '#00FFFF'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.boxShadow = '0px 10px 20px 0px #00FFFF26';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#00FFFF';
                e.currentTarget.style.boxShadow = '0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)';
              }}
            >
              BOOK A FOUNDER&apos;S CALL
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19Z" fill="black"/>
              </svg>
            </button>
          </div>
        </StatsProvider>
      </div>
    </section>
  );
}
