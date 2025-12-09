import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts, fetchCategories } from "@/store/productsSlice";

export const CategoryProductsPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { products, categories, loading } = useAppSelector((state) => state.products);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [saleOnly, setSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const category = categories.find(c => c.id === parseInt(id || "0"));
  let categoryProducts = products.filter(p => p.categoryId === parseInt(id || "0"));

  if (minPrice) {
    categoryProducts = categoryProducts.filter(p => (p.discountPrice || p.price) >= parseFloat(minPrice));
  }
  if (maxPrice) {
    categoryProducts = categoryProducts.filter(p => (p.discountPrice || p.price) <= parseFloat(maxPrice));
  }
  if (saleOnly) {
    categoryProducts = categoryProducts.filter(p => p.discountPrice);
  }

  if (sortBy === "price-asc") {
    categoryProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sortBy === "price-desc") {
    categoryProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (sortBy === "name") {
    categoryProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
        <Breadcrumb items={[
          { label: "Categories", href: "/categories" },
          { label: category?.title || "Category" }
        ]} />
        
        <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] mb-10">
          {category?.title || "Category"}
        </h1>

        <div className="flex gap-8 mb-10 items-center flex-wrap">
          <div className="flex items-center gap-4">
            <span className="text-txtgrey font-medium">Price:</span>
            <Input
              type="number"
              placeholder="From"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-24"
            />
            <span>-</span>
            <Input
              type="number"
              placeholder="To"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-24"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="sale"
              checked={saleOnly}
              onCheckedChange={(checked) => setSaleOnly(checked as boolean)}
            />
            <label htmlFor="sale" className="text-txtgrey font-medium cursor-pointer">
              Sale items only
            </label>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-txtgrey font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-md px-4 py-2"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap w-full items-start gap-8">
          {loading ? (
            <div className="text-xl">Loading products...</div>
          ) : categoryProducts.length === 0 ? (
            <div className="text-xl text-txtgrey">No products found in this category.</div>
          ) : (
            categoryProducts.map((product) => (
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
      </main>

      <Footer />
    </div>
  );
};
