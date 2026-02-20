import React, { useRef, useEffect, useState } from "react";

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number; // px per second
  pauseOnHover?: boolean;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speed = 60,
  pauseOnHover = true,
  className = "",
}) => {

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [animationDuration, setAnimationDuration] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [keyframeName, setKeyframeName] = useState('');

  // Helper to wait for all images to load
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

  // Calculate content width and animation duration
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    function updateWidth() {
      if (!trackRef.current) return;
      waitForImagesLoad(trackRef.current, () => {
        const width = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
        setContentWidth(width);
        setAnimationDuration(width && speed ? width / speed : 0);
        // Generate a unique keyframe name for this width
        const kfName = `marquee-scroll-${Math.floor(width)}`;
        setKeyframeName(kfName);
        // Remove any previous keyframes with this name
        const styleSheet = document.getElementById('marquee-keyframes-style') as HTMLStyleElement;
        if (styleSheet) styleSheet.remove();
        // Inject new keyframes
        const style = document.createElement('style');
        style.id = 'marquee-keyframes-style';
        style.innerHTML = `@keyframes ${kfName} { 0% { transform: translateX(0); } 100% { transform: translateX(-${width}px); } }`;
        document.head.appendChild(style);
      });
    }
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
      clearTimeout(timeout);
    };
    // eslint-disable-next-line
  }, [children, speed]);

  // Pause on hover
  const handleMouseEnter = () => pauseOnHover && setIsPaused(true);
  const handleMouseLeave = () => pauseOnHover && setIsPaused(false);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      aria-roledescription="marquee"
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap"
        style={{
          minWidth: '100%',
          animation: animationDuration && keyframeName
            ? `${keyframeName} ${animationDuration}s linear infinite`
            : undefined,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        <div className="flex whitespace-nowrap" aria-hidden="true">
          {children}
        </div>
        <div className="flex whitespace-nowrap" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};
