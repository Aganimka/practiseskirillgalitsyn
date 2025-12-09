import { ShoppingCartIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";

const navigationItems = [
  { label: "Main Page", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "All products", href: "/products" },
  { label: "All sales", href: "/sales" },
];

export const Header = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="w-full h-32 bg-white border-b border-[#dddddd]">
      <div className="relative w-full h-full max-w-[1440px] mx-auto px-10">
        <Link to="/" className="absolute top-[30px] left-10 w-[70px] h-[70px] bg-green rounded-[35px] block">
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
        </Link>

        <nav className="absolute top-[54px] left-[calc(50.00%_-_259px)] inline-flex items-start justify-center gap-8">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-0 hover:bg-transparent"
              asChild
            >
              <Link
                to={item.href}
                className="[font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl tracking-[0] leading-[26px] whitespace-nowrap hover:text-green transition-colors"
              >
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>

        <Link to="/cart" className="absolute top-[41px] right-10">
          <Button
            variant="ghost"
            size="icon"
            className="w-12 h-12 hover:bg-transparent relative"
          >
            <ShoppingCartIcon className="w-12 h-12 text-txtblack" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
};
