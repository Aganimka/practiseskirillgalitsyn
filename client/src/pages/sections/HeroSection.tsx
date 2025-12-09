import React from "react";
import { Button } from "@/components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[600px] flex bg-[url(/figmaAssets/img-8.png)] bg-cover bg-center">
      <div className="flex flex-col items-start justify-center gap-10 w-full max-w-[1360px] mx-10">
        <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtwhite text-8xl tracking-[0] leading-[105.6px]">
          Amazing Discounts on Garden Products!
        </h1>

        <Button className="bg-green hover:bg-green/90 rounded-md px-14 py-4 h-auto">
          <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtwhite text-xl tracking-[0] leading-[26px]">
            Check out
          </span>
        </Button>
      </div>
    </section>
  );
};
