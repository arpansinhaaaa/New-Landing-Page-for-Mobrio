import { ArrowRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

export const NewsletterSignupSection = (): JSX.Element => {
  return (
    <section className="relative w-full flex justify-center px-4 py-12">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-[163px] px-6 lg:px-[68px] py-[50px] w-full max-w-[1276px] rounded-[30px] overflow-hidden shadow-[0px_40px_80px_-20px_#0000002e] bg-[linear-gradient(180deg,rgba(42,42,42,0)_0%,rgba(0,255,255,0.17)_100%),linear-gradient(0deg,rgba(42,42,42,1)_0%,rgba(42,42,42,1)_100%)]">
        <div className="flex flex-col w-full lg:w-[538px] items-center lg:items-end gap-[7px]">
          <div className="w-full lg:w-[544px] text-center lg:text-left">
            <h2 className="[font-family:'Manrope',Helvetica] font-extrabold text-white text-[32px] lg:text-[40px] tracking-[0] leading-[48px] lg:leading-[60px]">
              Ready to take your product
            </h2>
            <div className="[font-family:'Manrope',Helvetica] font-extrabold text-[32px] lg:text-[40px] tracking-[0] leading-[48px] lg:leading-[60px]">
              <span className="text-white">to the </span>
              <span className="[text-shadow:0px_0px_20px_#00ffff66] text-[#00ffff]">
                next level?
              </span>
            </div>
          </div>

          <p className="text-center lg:text-left w-full [font-family:'Manrope',Helvetica] font-normal text-gray-400 text-[15px] tracking-[0] leading-[18.0px]">
            Get in touch today and let&#39;s build something extraordinary
            together.
          </p>
        </div>

        <div className="flex flex-col w-full lg:w-[440px] items-stretch gap-[19px]">
          <Input
            type="email"
            placeholder="Enter your email"
            className="h-[59px] bg-[#222222] border-none rounded-[30px] px-6 [font-family:'Manrope',Helvetica] font-medium text-[#888888] text-[15px] placeholder:text-[#888888]"
          />

          <Button className="h-[47px] bg-white hover:bg-gray-100 text-black rounded-[30px] [font-family:'Manrope',Helvetica] font-semibold text-[15px] gap-2">
            Get Started
            <ArrowRightIcon className="w-3 h-2.5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
