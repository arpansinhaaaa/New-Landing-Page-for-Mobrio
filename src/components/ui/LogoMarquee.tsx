import React, { useRef, useEffect, useState } from "react";

interface LogoMarqueeProps {
  children: React.ReactNode;
  speed?: number; // px per second
  className?: string;
}

export const LogoMarquee: React.FC<LogoMarqueeProps> = ({
  children,
  speed = 60,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [translateX, setTranslateX] = useState(0);

  // Helper: Wait for all images to load
  function waitForImagesLoad(node: HTMLElement, cb: () => void) {
    const images = node.querySelectorAll("img");
    let loaded = 0;
    if (images.length === 0) return cb();
    images.forEach((img) => {
      if ((img as HTMLImageElement).complete) {
        loaded++;
        if (loaded === images.length) cb();
      } else {
        img.addEventListener("load", () => {
          loaded++;
          if (loaded === images.length) cb();
        });
        img.addEventListener("error", () => {
          loaded++;
          if (loaded === images.length) cb();
        });
      }
    });
  }

  // Measure width after images load and on resize
  useEffect(() => {
    function updateWidth() {
      if (!trackRef.current) return;
      waitForImagesLoad(trackRef.current, () => {
        const width = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
        setContentWidth(width);
      });
    }
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, [children]);

  // Animation loop
  useEffect(() => {
    if (!contentWidth) return;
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
        if (Math.abs(next) >= contentWidth) {
          next = 0;
        }
        return next;
      });
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [contentWidth, speed, isPaused]);

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden ${className}`}
      style={{ padding: 0 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      aria-roledescription="marquee"
    >
      <div
        ref={trackRef}
        className="flex"
        style={{
          transform: `translateX(${translateX}px)`,
          transition: "none",
          willChange: "transform",
        }}
      >
        <div className="flex" aria-hidden="false">
          {children}
        </div>
        <div className="flex" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};
