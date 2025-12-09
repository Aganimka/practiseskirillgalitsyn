import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts, fetchCategories } from "@/store/productsSlice";
import { addToCart } from "@/store/cartSlice";
import { useToast } from "@/hooks/use-toast";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const { products, categories, loading } = useAppSelector((state) => state.products);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const product = products.find(p => p.id === parseInt(id || "0"));
  const category = product ? categories.find(c => c.id === product.categoryId) : null;
  const discount = product?.discountPrice ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : null;

  const handleAddToCart = () => {
    if (!product) return;
    
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        discountPrice: product.discountPrice || undefined,
        image: product.image,
      }));
    }
    
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.title} has been added to your cart.`,
    });
  };

  if (loading) {
    return (
      <div className="bg-white w-full min-w-[1440px] flex flex-col">
        <Header />
        <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
          <div className="text-xl">Loading product...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-white w-full min-w-[1440px] flex flex-col">
        <Header />
        <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
          <div className="text-xl">Product not found.</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
        <Breadcrumb items={[
          { label: "Categories", href: "/categories" },
          { label: category?.title || "Category", href: `/categories/${category?.id}` },
          { label: product.title }
        ]} />

        <div className="flex gap-16 mt-8">
          <div className="relative w-[600px] h-[600px]">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover rounded-xl"
            />
            {discount && (
              <Badge className="absolute top-4 right-4 bg-green hover:bg-green px-3 py-2 rounded-md">
                <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtwhite text-2xl">
                  -{discount}%
                </span>
              </Badge>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-8">
            <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[48px] leading-[52px]">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-4">
              <span className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px]">
                ${product.discountPrice || product.price}
              </span>
              {product.discountPrice && (
                <span className="[font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-3xl line-through">
                  ${product.price}
                </span>
              )}
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-12 w-12"
                >
                  <Minus className="w-5 h-5" />
                </Button>
                <span className="w-16 text-center text-xl font-semibold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-12 w-12"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>

              <Button
                onClick={handleAddToCart}
                className="bg-green hover:bg-green/90 px-12 py-6 h-auto text-xl font-semibold"
              >
                Add to cart
              </Button>
            </div>

            <div className="mt-8">
              <h2 className="[font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-2xl mb-4">
                Description
              </h2>
              <p className="[font-family:'Montserrat',Helvetica] text-txtgrey text-lg leading-7">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
