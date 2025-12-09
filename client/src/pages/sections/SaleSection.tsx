import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const saleProducts = [
  {
    id: 1,
    title: "Decorative forged bridge",
    image: "/figmaAssets/img.png",
    currentPrice: "$500",
    originalPrice: "$1000",
    discount: "-50%",
  },
  {
    id: 2,
    title: "Flower basket",
    image: "/figmaAssets/img-1.png",
    currentPrice: "$100",
    originalPrice: "$150",
    discount: "-34%",
  },
  {
    id: 3,
    title: "Aquarium lock",
    image: "/figmaAssets/img-2.png",
    currentPrice: "$150",
    originalPrice: "$200",
    discount: "-25%",
  },
  {
    id: 4,
    title: "Secateurs",
    image: "/figmaAssets/img-3.png",
    currentPrice: "$199",
    originalPrice: "$240",
    discount: "-17%",
  },
];

export const SaleSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-10 w-full">
      <header className="flex w-full items-center gap-8">
        <h2 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] whitespace-nowrap">
          Sale
        </h2>

        <div className="pt-2.5 pb-0 px-0 flex-1 flex items-center gap-4">
          <img
            className="flex-1 h-px object-cover"
            alt="Line"
            src="/figmaAssets/line--1.svg"
          />

          <Button
            variant="outline"
            className="h-auto px-4 py-2 rounded-md border-[#dddddd] [font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-base tracking-[0] leading-[20.2px]"
          >
            All sales
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap w-full items-start gap-8">
        {saleProducts.map((product) => (
          <Card
            key={product.id}
            className="inline-flex flex-col items-start gap-5 flex-[0_0_auto] rounded-xl overflow-hidden border-[#dddddd] relative"
          >
            <div className="relative w-full">
              <img
                className="h-[284px] border-b border-solid border-[#dddddd] w-full object-cover"
                alt={product.title}
                src={product.image}
              />

              <Badge className="absolute top-4 right-4 bg-green hover:bg-green px-2 py-1 rounded-md">
                <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtwhite text-xl tracking-[0.60px] leading-[26px] whitespace-nowrap">
                  {product.discount}
                </span>
              </Badge>
            </div>

            <CardContent className="flex w-[316px] gap-4 pt-0 pb-8 px-8 flex-col items-start">
              <h3 className="self-stretch [font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl tracking-[0] leading-[26px]">
                {product.title}
              </h3>

              <div className="flex items-baseline gap-4 self-stretch w-full">
                <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-[40px] tracking-[0] leading-[44px] whitespace-nowrap">
                  {product.currentPrice}
                </span>

                <span className="[font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-xl tracking-[0] leading-[26px] line-through whitespace-nowrap">
                  {product.originalPrice}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
