import { ChevronDownIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../../components/ui/navigation-menu";

const navigationItems = [
  { label: "Home", hasDropdown: false },
  { label: "Services", hasDropdown: true },
  { label: "Products", hasDropdown: false },
  { label: "Pricing", hasDropdown: false },
  { label: "Resources", hasDropdown: true },
  { label: "About", hasDropdown: true },
];

export const MainNavigationBarSection = (): JSX.Element => {
  return (
    <nav className="flex w-full h-[89px] items-center justify-between px-[65px] py-0 fixed top-0 left-0 bg-[#1a1a1a33] overflow-hidden border border-solid border-[#ffffff0d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] z-50">
      <img
        className="relative w-[181px] h-[181px] mt-[-46.00px] mb-[-46.00px] object-cover"
        alt="Mobrio Logo"
        src="/images/mobrio_logo_1024.png"
      />

      <NavigationMenu>
        <NavigationMenuList className="flex items-center gap-[49px]">
          {navigationItems.map((item, index) => (
            <NavigationMenuItem key={index}>
              {item.hasDropdown ? (
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent [font-family:'Manrope',Helvetica] font-medium text-white text-[15px] tracking-[0] leading-[15px] whitespace-nowrap p-0 h-auto gap-1 hover:text-[#00ffff] transition-colors">
                  {item.label}
                </NavigationMenuTrigger>
              ) : (
                <NavigationMenuLink className="[font-family:'Manrope',Helvetica] font-medium text-[#b3b3b3] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap cursor-pointer hover:text-white transition-colors">
                  {item.label}
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <Button className="bg-[#00ffff] hover:bg-white hover:text-black text-[#222222] [font-family:'Manrope',Helvetica] font-semibold text-base tracking-[0.10px] leading-5 px-4 py-4 rounded-[30px] h-auto transition-all duration-300">
        Contact Us
      </Button>
    </nav>
  );
};
