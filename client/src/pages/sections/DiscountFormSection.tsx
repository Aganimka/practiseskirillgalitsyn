import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const DiscountFormSection = (): JSX.Element => {
  const formFields = [
    { placeholder: "Name" },
    { placeholder: "Phone number" },
    { placeholder: "Email" },
  ];

  return (
    <section className="w-full flex flex-col items-center gap-6 pt-8 pb-8 px-8 rounded-xl bg-[linear-gradient(220deg,rgba(11,113,11,1)_0%,rgba(51,153,51,1)_100%)]">
      <h2 className="self-stretch [font-family:'Montserrat',Helvetica] font-bold text-txtwhite text-[64px] text-center tracking-[0] leading-[70.4px]">
        5% off on the first order
      </h2>

      <div className="flex flex-col lg:flex-row items-center gap-8 w-full max-w-[1312px]">
        <img
          className="w-full lg:w-[748px] h-auto lg:h-[360px] object-cover"
          alt="Fresh vegetables and plants"
          src="/figmaAssets/image.png"
        />

        <div className="flex flex-col w-full lg:w-[516px] items-start gap-8">
          <div className="flex flex-col items-start gap-4 w-full">
            {formFields.map((field, index) => (
              <Input
                key={index}
                placeholder={field.placeholder}
                className="w-full h-auto px-8 py-4 rounded-md border border-solid border-white bg-transparent text-txtwhite placeholder:text-txtwhite [font-family:'Montserrat',Helvetica] font-medium text-xl leading-[26px]"
              />
            ))}
          </div>

          <Button className="w-full h-auto justify-center gap-2.5 px-8 py-4 bg-white rounded-md [font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-xl text-center tracking-[0] leading-[26px] hover:bg-white/90">
            Get a discount
          </Button>
        </div>
      </div>
    </section>
  );
};
