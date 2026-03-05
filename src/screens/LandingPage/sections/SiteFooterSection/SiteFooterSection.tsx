import { Separator } from "../../../../components/ui/separator";

const exploreLinks = [
  { label: "Services", col: 1, row: 2 },
  { label: "Products", col: 2, row: 2 },
  { label: "Pricing", col: 1, row: 3 },
  { label: "Case Studies", col: 2, row: 3 },
  { label: "About", col: 2, row: 4 },
  { label: "FAQ", col: 1, row: 4 },
  { label: "Blogs", col: 1, row: 5 },
  { label: "Clients", col: 2, row: 5 },
];

const serviceLinks = [
  { label: "KMP Migration", col: 1, row: 1 },
  { label: "AI-Augmented Workflows", col: 1, row: 2 },
  { label: "AI Integration", col: 2, row: 2 },
  { label: "Performance & Stability", col: 1, row: 3 },
  { label: "MVP & Feature Development", col: 2, row: 3 },
  { label: "CI/CD & Release", col: 1, row: 4 },
  { label: "Team Mentoring", col: 2, row: 4 },
  { label: "Compose Migration", col: 1, row: 5 },
];

const socialIcons = [
  { src: "/images/frame-1.svg", alt: "LinkedIn" },
  { src: "/images/svgrepo-iconcarrier-1.svg", alt: "Twitter/X" },
  { src: "/images/group.svg", alt: "GitHub" },
];

export const SiteFooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-r from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0)] flex justify-center mt-20 pb-10">
      <div className="relative w-full max-w-[1440px] px-[80px]">
        {/* Background glow lines matching Figma */}
        <div className="absolute inset-x-0 h-[395px] top-[30px]" style={{ backgroundImage: "linear-gradient(103.937deg, rgba(255, 255, 255, 0.15) 0.21792%, rgba(255, 255, 255, 0) 99.782%)" }}>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_1px_rgba(255,255,255,0.1)]" />
        </div>

        <div className="relative z-10 w-full flex flex-col pt-16">
          <div className="flex justify-between w-full h-[329px]">
            {/* Left Block - Logo & Info */}
            <div className="w-[304px] flex flex-col relative h-[329px]">
              <div className="absolute top-[30px] w-[181px] h-[181px]">
                <img alt="Logo" className="w-full h-full object-cover" src="/images/mobrio_logo_1024_foot.png" />
              </div>
              <div className="absolute top-[143px] w-full font-['Manrope'] font-medium text-[#b0b0b0] text-[14px] leading-[20px] whitespace-pre">
                <p className="mb-0">Your trusted partner in refactoring and scaling </p>
                <p>mobile applications.</p>
              </div>

              <p className="absolute top-[204px] font-['Manrope'] font-normal text-[#888] text-[14px] leading-[20px] whitespace-nowrap">
                Follow us here:
              </p>

              <div className="absolute top-[236px] flex gap-[18px]">
                {socialIcons.map((icon, index) => (
                  <div key={index} className="w-[38px] h-[38px] cursor-pointer hover:opacity-80 transition-opacity">
                    <img alt={icon.alt} className="w-full h-full object-contain" src={icon.src} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block - Links */}
            <div className="flex gap-[110px] pr-2">
              {/* Explore */}
              <div className="w-[200px] flex flex-col relative h-full pt-[81px]">
                <p className="absolute top-[0px] font-['Manrope'] font-medium text-[#6d6d6d] text-[18px] leading-[20px]">Explore</p>
                <Separator className="absolute top-[24px] w-[185.5px] bg-[#333]" />

                <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3">
                  {exploreLinks.map((link, i) => (
                    <div key={i} className="flex h-[40px] items-center justify-start py-[10px] group cursor-pointer">
                      <p className="font-['Manrope'] font-medium text-white text-[16px] leading-[20px] group-hover:text-[#0ff] group-hover:underline transition-colors whitespace-nowrap">{link.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div className="w-[450px] flex flex-col relative h-full pt-[81px]">
                <p className="absolute top-[0px] font-['Manrope'] font-medium text-[#6d6d6d] text-[18px] leading-[20px]">Services</p>
                <Separator className="absolute top-[24px] w-[427px] bg-[#333]" />

                <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3 w-[450px]">
                  {serviceLinks.map((link, i) => (
                    <div key={i} className="flex h-[40px] items-center justify-start py-[10px] group cursor-pointer w-max">
                      <p className="font-['Manrope'] font-medium text-white text-[16px] leading-[20px] group-hover:text-[#0ff] group-hover:underline transition-colors whitespace-nowrap">{link.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Separator className="w-full max-w-[1099px] bg-[#333] mt-8" />

          {/* Bottom Bar */}
          <div className="w-full flex justify-between items-center py-6 px-1 flex-wrap">
            <div className="font-['Manrope'] font-normal text-[#888] text-[14px] leading-[20px] hover:text-[#0ff] cursor-pointer transition-colors whitespace-nowrap">
              Terms of Service
            </div>

            <p className="font-['Manrope'] font-medium text-[rgba(136,136,136,0.6)] text-[14px] leading-[20px] whitespace-nowrap">
              © 2026 Mobrio Studio. All rights reserved.
            </p>

            <div className="flex items-center gap-2 whitespace-nowrap">
              <p className="font-['Manrope'] font-medium text-[#6d6d6d] text-[16px] leading-[20px] m-0">Drop us a line:</p>
              <a href="mailto:info@mobrio.studio" className="font-['Manrope'] font-medium text-white text-[18px] leading-[20px] underline hover:text-[#0ff] transition-colors">
                info@mobrio.studio
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
