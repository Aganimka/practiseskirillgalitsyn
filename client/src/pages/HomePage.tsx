import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { DiscountForm } from "@/components/DiscountForm";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts, fetchCategories } from "@/store/productsSlice";

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const { products, categories, loading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const saleProducts = products.filter(p => p.discountPrice).slice(0, 4);

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <section className="relative w-full h-[600px] flex bg-[url(/figmaAssets/img-8.png)] bg-cover bg-center">
        <div className="flex flex-col items-start justify-center gap-10 w-full max-w-[1360px] mx-10">
          <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtwhite text-8xl tracking-[0] leading-[105.6px]">
            Amazing Discounts on Garden Products!
          </h1>

          <Link to="/sales">
            <Button className="bg-green hover:bg-green/90 rounded-md px-14 py-4 h-auto">
              <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtwhite text-xl tracking-[0] leading-[26px]">
                Check out
              </span>
            </Button>
          </Link>
        </div>
      </section>

      <section className="inline-flex flex-col items-start gap-10 w-full py-16 px-10 max-w-[1440px] mx-auto">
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

            <Link to="/categories">
              <Button
                variant="outline"
                className="h-auto px-4 py-2 rounded-md border-[#dddddd] [font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-base hover:text-green hover:border-green"
              >
                All categories
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap w-full items-start gap-8">
          {loading ? (
            <div>Loading categories...</div>
          ) : (
            categories.map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                image={category.image}
              />
            ))
          )}
        </div>
      </section>

      <section className="py-16 px-10 max-w-[1440px] mx-auto w-full">
        <DiscountForm />
      </section>

      <section className="flex flex-col items-start gap-10 w-full py-16 px-10 max-w-[1440px] mx-auto">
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

            <Link to="/sales">
              <Button
                variant="outline"
                className="h-auto px-4 py-2 rounded-md border-[#dddddd] [font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-base tracking-[0] leading-[20.2px] hover:text-green hover:border-green"
              >
                All sales
              </Button>
            </Link>
          </div>
        </header>

        <div className="flex flex-wrap w-full items-start gap-8">
          {loading ? (
            <div>Loading products...</div>
          ) : (
            saleProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                discountPrice={product.discountPrice}
                image={product.image}
              />
            ))
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};
