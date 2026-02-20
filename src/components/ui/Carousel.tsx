import React, { useRef, useState, useEffect, useCallback } from "react";

interface CarouselProps {
  images: { src: string; alt: string }[];
  autoPlayInterval?: number;
}

const TRANSITION_DURATION = 500; // ms

export const Carousel: React.FC<CarouselProps> = ({ images, autoPlayInterval = 3000 }) => {
  const [current, setCurrent] = useState(1); // 1 because of cloned first
  const [isAnimating, setIsAnimating] = useState(false);
  const [width, setWidth] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const resizeTimeout = useRef<NodeJS.Timeout | null>(null);

  // Clone first and last for infinite effect
  const slides = [images[images.length - 1], ...images, images[0]];

  // Set width on mount and resize
  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.offsetWidth);
    }
  }, []);

  useEffect(() => {
    updateWidth();
    const handleResize = () => {
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
      resizeTimeout.current = setTimeout(updateWidth, 100);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
    };
  }, [updateWidth]);

  // Auto-play
  useEffect(() => {
    if (!autoPlayInterval) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      next();
    }, autoPlayInterval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line
  }, [current, autoPlayInterval]);

  // Slide to next
  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => prev + 1);
  }, [isAnimating]);

  // Slide to prev
  const prev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => prev - 1);
  }, [isAnimating]);

  // Handle transition end for infinite effect
  const handleTransitionEnd = () => {
    setIsAnimating(false);
    if (current === slides.length - 1) {
      setCurrent(1);
    } else if (current === 0) {
      setCurrent(slides.length - 2);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  // Touch/swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setTouchDelta(0);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStart !== null) {
      setTouchDelta(e.touches[0].clientX - touchStart);
    }
  };
  const onTouchEnd = () => {
    if (touchDelta > 50) prev();
    else if (touchDelta < -50) next();
    setTouchStart(null);
    setTouchDelta(0);
  };

  // Pagination dots
  const goTo = (idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(idx + 1);
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      ref={containerRef}
      aria-roledescription="carousel"
      tabIndex={0}
    >
      <div
        className="flex"
        style={{
          width: width * slides.length,
          transform: `translateX(${-current * width + (touchStart !== null ? touchDelta : 0)}px)` ,
          transition: isAnimating && touchStart === null ? `transform ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1)` : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        role="group"
        aria-label="Client logos carousel"
      >
        {slides.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 flex-grow-0 flex items-center justify-center"
            style={{ width }}
            aria-hidden={current !== idx}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-[65px] w-auto object-contain"
              draggable={false}
            />
          </div>
        ))}
      </div>
      {/* Arrows */}
      <button
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 z-10 focus:outline-none"
        onClick={prev}
        aria-label="Previous logo"
      >
        &#8592;
      </button>
      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 z-10 focus:outline-none"
        onClick={next}
        aria-label="Next logo"
      >
        &#8594;
      </button>
      {/* Pagination dots */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-2 flex gap-2 z-10">
        {images.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full ${current - 1 === idx ? "bg-white" : "bg-gray-400"}`}
            onClick={() => goTo(idx)}
            aria-label={`Go to logo ${idx + 1}`}
            aria-current={current - 1 === idx}
          />
        ))}
      </div>
    </div>
  );
};
