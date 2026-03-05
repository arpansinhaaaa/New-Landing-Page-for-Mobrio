import { useRef, useEffect, useState } from "react";

export const LogoSection = (): JSX.Element => {
    const logos = [
        { src: '/images/logos_diff/image.png', alt: 'Byjus' },
        { src: '/images/logos_diff/img2.png', alt: 'Frontier' },
        { src: '/images/logos_diff/img3.png', alt: 'Paytm' },
        { src: '/images/logos_diff/img4.png', alt: 'JioCinema' },
        { src: '/images/logos_diff/img5.png', alt: 'Hulu' },
        { src: '/images/logos_diff/img6.png', alt: 'Gojek' },
        { src: '/images/logos_diff/img7.png', alt: 'Logo 7' },
        { src: '/images/logos_diff/img8.png', alt: 'Logo 8' },
        { src: '/images/logos_diff/img9.png', alt: 'Logo 9' },
    ];

    const marqueeContainerRef = useRef<HTMLDivElement>(null);
    const marqueeTrackRef = useRef<HTMLDivElement>(null);
    const [trackWidth, setTrackWidth] = useState(0);
    const [translateX, setTranslateX] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const speed = 120; // px per second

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

    const handleMouseEnter = () => setIsPaused(true);
    const handleMouseLeave = () => setIsPaused(false);

    return (
        <div className="relative w-full py-20 bg-[#111111] overflow-x-clip flex flex-col items-center border-t border-[rgba(255,255,255,0.05)]">
            <p className="font-['Manrope'] font-medium text-[20px] text-white text-center mb-12 max-w-2xl px-4">
                Scaled solutions for millions worldwide at unicorns and industry leaders
            </p>

            <div
                ref={marqueeContainerRef}
                className="w-screen overflow-hidden mb-12"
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
                        gap: '6rem',
                        width: 'max-content',
                    }}
                >
                    {[...logos, ...logos].map((logo, idx) => (
                        <img
                            key={logo.src + '-' + idx}
                            src={logo.src}
                            alt={logo.alt}
                            className={`flex-shrink-0 object-contain select-none opacity-80 hover:opacity-100 transition-opacity duration-200 h-10 md:h-12 w-auto`}
                            draggable={false}
                            aria-hidden={idx >= logos.length}
                        />
                    ))}
                </div>
            </div>

            <p className="font-['Manrope'] font-light text-[12px] text-[rgba(255,255,255,0.45)] text-center max-w-4xl px-4 leading-relaxed">
                Experiences gained through Mobrio Studio and/or Rivu Chakraborty's previous roles/involvements at these organizations.
                Logos are trademarks of their respective owners and are shown solely to indicate prior experience;
                Mobrio Studio and Rivu Chakraborty make no claim of ownership or endorsement.
            </p>
        </div>
    );
};
