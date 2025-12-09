import React from "react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    image: "/figmaAssets/img-4.png",
    title: "Fertilizer",
  },
  {
    image: "/figmaAssets/img-5.png",
    title: "Protective products and septic tanks",
  },
  {
    image: "/figmaAssets/img-6.png",
    title: "Planting material",
  },
  {
    image: "/figmaAssets/img-7.png",
    title: "Tools and equipment",
  },
];

export const CategoriesSection = (): JSX.Element => {
  return (
    <section className="inline-flex flex-col items-start gap-10 w-full">
      <div className="flex w-full items-center gap-8">
        <h2 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] whitespace-nowrap">
          Categories
        </h2>

        <div className="pt-2.5 pb-0 px-0 flex-1 flex items-center gap-4">
          <img
            className="flex-1 h-px object-cover"
            alt="Line"
            src="/figmaAssets/line-.svg"
          />

          <Button
            variant="outline"
            className="h-auto px-4 py-2 rounded-md border-[#dddddd] [font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-base"
          >
            All categories
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap w-full items-start gap-8">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col w-[316px] items-center gap-4 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <img
              className="h-[350px] rounded-xl w-full object-cover"
              alt={category.title}
              src={category.image}
            />

            <div className="self-stretch [font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl text-center tracking-[0] leading-[26px]">
              {category.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
