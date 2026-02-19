import { Separator } from "../../../../components/ui/separator";

const exploreLinks = [
  { label: "Services", col: 1, row: 2 },
  { label: "Products", col: 2, row: 2 },
  { label: "Pricing", col: 1, row: 3 },
  { label: "Case Studies", col: 2, row: 3 },
  { label: "Blogs", col: 1, row: 4 },
  { label: "About", col: 2, row: 4 },
  { label: "FAQ", col: 1, row: 5 },
  { label: "Clients", col: 1, row: 6 },
];

const serviceLinks = [
  { label: "KMP Migration", col: 1, row: 1 },
  { label: "Legacy Code Refactoring", col: 2, row: 1 },
  { label: "AI-Augmented Workflows", col: 1, row: 2 },
  { label: "AI Integration", col: 2, row: 2 },
  { label: "Performance & Stability", col: 1, row: 3 },
  { label: "MVP & Feature Development", col: 2, row: 3 },
  { label: "CI/CD & Release", col: 1, row: 4 },
  { label: "Team Mentoring", col: 2, row: 4 },
  { label: "Compose Migration", col: 1, row: 5 },
];

const socialIcons = [
  { src: "/frame-1.svg", alt: "Frame" },
  { src: "/svgrepo-iconcarrier-1.svg", alt: "Svgrepo iconcarrier" },
  { src: "/group.svg", alt: "Group" },
];

export const SiteFooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-transparent bg-[linear-gradient(90deg,rgba(255,255,255,0.01)_0%,rgba(255,255,255,0)_100%)]">
      <div className="relative w-full shadow-[inset_0px_1px_0px_1px_#ffffff1a] bg-[linear-gradient(133deg,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0)_100%)] px-20 py-[30px]">
        <div className="flex flex-col gap-8">
          <div className="flex gap-[218px]">
            <div className="flex w-[304px] flex-col items-start gap-[19px]">
              <div className="flex flex-col gap-2">
                <img className="w-[158px] h-14" alt="Logo" src="/logo.png" />
                <p className="[font-family:'Manrope',Helvetica] font-medium text-[#b0b0b0] text-sm tracking-[0] leading-5">
                  Your trusted partner in refactoring and scaling
                  <br />
                  mobile applications.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <p className="[font-family:'Manrope',Helvetica] font-normal text-[#888888] text-sm tracking-[0] leading-5">
                  Follow us here:
                </p>
                <div className="flex gap-[18px]">
                  {socialIcons.map((icon, index) => (
                    <img
                      key={index}
                      className="w-[38px] h-[38px]"
                      alt={icon.alt}
                      src={icon.src}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-[110px]">
              <div className="flex flex-col gap-3">
                <h3 className="[font-family:'Manrope',Helvetica] font-medium text-[#6d6d6d] text-lg tracking-[0] leading-5">
                  Explore
                </h3>
                <Separator className="w-[186px] bg-white/10" />
                <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                  {exploreLinks.map((link, index) => (
                    <a
                      key={index}
                      href="#"
                      className="[font-family:'Manrope',Helvetica] font-medium text-white text-base tracking-[0] leading-5 hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="[font-family:'Manrope',Helvetica] font-medium text-[#6d6d6d] text-lg tracking-[0] leading-5">
                  Services
                </h3>
                <Separator className="w-[427px] bg-white/10" />
                <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                  {serviceLinks.map((link, index) => (
                    <a
                      key={index}
                      href="#"
                      className="[font-family:'Manrope',Helvetica] font-medium text-white text-base tracking-[0] leading-5 hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div className="flex items-center justify-between">
            <a
              href="#"
              className="[font-family:'Manrope',Helvetica] font-normal text-[#888888] text-sm tracking-[0] leading-5 hover:underline"
            >
              Terms of Service
            </a>

            <p className="[font-family:'Manrope',Helvetica] font-medium text-[#88888899] text-sm tracking-[0] leading-5">
              © 2026 Mobrio Studio. All rights reserved.
            </p>

            <div className="flex items-center gap-0">
              <span className="[font-family:'Manrope',Helvetica] font-medium text-[#6d6d6d] text-base tracking-[0] leading-5">
                Drop us a line:
              </span>
              <a
                className="[font-family:'Manrope',Helvetica] font-medium text-white text-lg tracking-[0] leading-5 underline"
                href="mailto:info@mobrio.studio"
                rel="noopener noreferrer"
                target="_blank"
              >
                info@mobrio.studio
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
