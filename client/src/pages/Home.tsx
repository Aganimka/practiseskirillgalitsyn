import React from "react";
import { CategoriesSection } from "./sections/CategoriesSection";
import { ContactFooterSection } from "./sections/ContactFooterSection";
import { DiscountFormSection } from "./sections/DiscountFormSection";
import { HeaderSection } from "./sections/HeaderSection";
import { HeroSection } from "./sections/HeroSection";
import { SaleSection } from "./sections/SaleSection";

export const Home = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <HeaderSection />
      <HeroSection />
      <CategoriesSection />
      <DiscountFormSection />
      <SaleSection />
      <ContactFooterSection />
    </div>
  );
};
