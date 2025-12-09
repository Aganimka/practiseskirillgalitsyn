import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/cartSlice";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  discountPrice?: number | null;
  image: string;
}

export const ProductCard = ({ id, title, price, discountPrice, image }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({
      id,
      title,
      price,
      discountPrice: discountPrice || undefined,
      image,
    }));
    toast({
      title: "Added to cart",
      description: `${title} has been added to your cart.`,
    });
  };

  return (
    <Link to={`/products/${id}`}>
      <Card className="inline-flex flex-col items-start gap-5 flex-[0_0_auto] rounded-xl overflow-hidden border-[#dddddd] relative hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="relative w-full">
          <img
            className="h-[284px] border-b border-solid border-[#dddddd] w-full object-cover"
            alt={title}
            src={image}
          />

          {discount && (
            <Badge className="absolute top-4 right-4 bg-green hover:bg-green px-2 py-1 rounded-md">
              <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtwhite text-xl tracking-[0.60px] leading-[26px] whitespace-nowrap">
                -{discount}%
              </span>
            </Badge>
          )}

          <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button 
              onClick={handleAddToCart}
              className="w-full bg-green hover:bg-green/90 text-white font-semibold"
            >
              Add to Cart
            </Button>
          </div>
        </div>

        <CardContent className="flex w-[316px] gap-4 pt-0 pb-8 px-8 flex-col items-start">
          <h3 className="self-stretch [font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl tracking-[0] leading-[26px]">
            {title}
          </h3>

          <div className="flex items-baseline gap-4 self-stretch w-full">
            <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-[40px] tracking-[0] leading-[44px] whitespace-nowrap">
              ${discountPrice || price}
            </span>

            {discountPrice && (
              <span className="[font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-xl tracking-[0] leading-[26px] line-through whitespace-nowrap">
                ${price}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
