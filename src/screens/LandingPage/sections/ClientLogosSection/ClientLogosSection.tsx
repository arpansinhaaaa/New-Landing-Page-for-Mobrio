import { useRef, useEffect, useState } from "react";
export const ClientLogosSection = (): JSX.Element => {
  // Logo data with image and alt
  const logos = [
    { src: '/images/book_call/free_code.png', alt: 'Free code review', className: 'w-[58.48px] h-[58.99px]' },
    { src: '/images/logos_diff/image.png', alt: 'Logo 1' },
    { src: '/images/logos_diff/img2.png', alt: 'Logo 2' },
    { src: '/images/logos_diff/img3.png', alt: 'Logo 3' },
    { src: '/images/logos_diff/img4.png', alt: 'Logo 4' },
    { src: '/images/logos_diff/img5.png', alt: 'Logo 5' },
    { src: '/images/logos_diff/img6.png', alt: 'Logo 6' },
    { src: '/images/logos_diff/img7.png', alt: 'Logo 7' },
    { src: '/images/logos_diff/img8.png', alt: 'Logo 8' },
    { src: '/images/logos_diff/img9.png', alt: 'Logo 9' },
  ];

  // Marquee logic for exactly 4 logos visible on desktop
  const marqueeContainerRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const speed = 120; // px per second


  // Wait for all images to load before measuring
  function waitForImagesLoad(node: HTMLElement, cb: () => void) {
    const images = node.querySelectorAll('img');
    let loaded = 0;
    if (images.length === 0) return cb();
    images.forEach((img) => {
      if ((img as HTMLImageElement).complete) {
        loaded++;
        if (loaded === images.length) cb();
      } else {
        img.addEventListener('load', () => {
          loaded++;
          if (loaded === images.length) cb();
        });
        img.addEventListener('error', () => {
          loaded++;
          if (loaded === images.length) cb();
        });
      }
    });
  }

  // Measure track width after images load and on resize
  useEffect(() => {
    function updateWidth() {
      if (!marqueeTrackRef.current) return;
      waitForImagesLoad(marqueeTrackRef.current, () => {
        setTrackWidth(marqueeTrackRef.current ? marqueeTrackRef.current.scrollWidth / 2 : 0);
      });
    }
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [logos]);

  // Animation loop
  useEffect(() => {
    if (!trackWidth) return;
    let frame: number;
    let lastTime = performance.now();
    function animate(now: number) {
      if (isPaused) {
        frame = requestAnimationFrame(animate);
        lastTime = now;
        return;
      }
      const elapsed = (now - lastTime) / 1000;
      lastTime = now;
      setTranslateX((prev) => {
        let next = prev - speed * elapsed;
        if (Math.abs(next) >= trackWidth) {
          next = 0;
        }
        return next;
      });
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [trackWidth, speed, isPaused]);

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Logo width: 25% for 4 logos, 50% for 2, 100% for 1


  return (
<section className="relative flex flex-col w-full items-center overflow-x-clip pb-16">
  <h2 className="max-w-4xl px-6 [font-family:'Manrope',Helvetica] font-bold text-white/80 text-xl md:text-2xl lg:text-3xl text-center leading-[1.5] mb-12">
    Scaled solutions for millions worldwide at unicorns and industry leaders
  </h2>


      <div
        ref={marqueeContainerRef}
        className="w-screen overflow-hidden mb-4"
        style={{ height: 80 }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        tabIndex={0}
        aria-roledescription="marquee"
      >
        <div
          ref={marqueeTrackRef}
          className="flex items-center"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: 'none',
            willChange: 'transform',
            gap: '3rem',
            width: 'max-content',
          }}
        >
          {[...logos, ...logos].map((logo, idx) => (
            <img
              key={logo.src + '-' + idx}
              src={logo.src}
              alt={logo.alt}
              className={`flex-shrink-0 object-contain select-none opacity-80 hover:opacity-100 transition-opacity duration-200 ${logo.className || 'h-12 w-auto'}`}
              draggable={false}
              aria-hidden={idx >= logos.length}
            />
          ))}
        </div>
      </div>

<p className="relative w-full max-w-[1277px] mt-0 [font-family:'Manrope',Helvetica] font-light text-[#ffffff73] text-xs text-center leading-relaxed">
  Experiences gained through Mobrio Studio and/or Rivu Chakraborty&#39;s
  previous roles/involvements at these organizations. Logos are trademarks
  of their respective owners and are shown solely to indicate prior
  experience; <br />
  Mobrio Studio and Rivu Chakraborty make no claim of ownership or
  endorsement.
</p>
      <div className="relative w-full max-w-[1362px] h-px bg-white/10" />
    </section>
  );
};
