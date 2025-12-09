import { ShoppingCartIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Main Page", href: "#" },
  { label: "Categories", href: "#" },
  { label: "All products", href: "#" },
  { label: "All sales", href: "#" },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="w-full h-32 bg-white border-b border-[#dddddd]">
      <div className="relative w-full h-full max-w-[1440px] mx-auto px-10">
        <div className="absolute top-[30px] left-10 w-[70px] h-[70px] bg-green rounded-[35px]">
          <img
            className="absolute w-[51.19%] h-[23.81%] top-[79.76%] left-[25.00%]"
            alt="Ground"
            src="/figmaAssets/ground.svg"
          />
          <img
            className="absolute h-[51.43%] top-[25.95%] left-[calc(50.00%_-_18px)] w-9"
            alt="Plant"
            src="/figmaAssets/plant.svg"
          />
        </div>

        <nav className="absolute top-[54px] left-[calc(50.00%_-_259px)] inline-flex items-start justify-center gap-8">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-0 hover:bg-transparent"
              asChild
            >
              <a
                href={item.href}
                className="[font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl tracking-[0] leading-[26px] whitespace-nowrap"
              >
                {item.label}
              </a>
            </Button>
          ))}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-[41px] right-10 w-12 h-12 hover:bg-transparent"
        >
          <ShoppingCartIcon className="w-12 h-12 text-txtblack" />
        </Button>
      </div>
    </header>
  );
};
