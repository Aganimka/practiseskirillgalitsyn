import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CategoryCard } from "@/components/CategoryCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCategories } from "@/store/productsSlice";

export const CategoriesPage = () => {
  const dispatch = useAppDispatch();
  const { categories, loading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
        <Breadcrumb items={[{ label: "Categories" }]} />
        
        <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] mb-10">
          Categories
        </h1>

        <div className="flex flex-wrap w-full items-start gap-8">
          {loading ? (
            <div className="text-xl">Loading categories...</div>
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
      </main>

      <Footer />
    </div>
  );
};
