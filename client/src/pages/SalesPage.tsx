import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts } from "@/store/productsSlice";

export const SalesPage = () => {
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((state) => state.products);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  let saleProducts = products.filter(p => p.discountPrice);

  if (minPrice) {
    saleProducts = saleProducts.filter(p => (p.discountPrice || p.price) >= parseFloat(minPrice));
  }
  if (maxPrice) {
    saleProducts = saleProducts.filter(p => (p.discountPrice || p.price) <= parseFloat(maxPrice));
  }

  if (sortBy === "price-asc") {
    saleProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sortBy === "price-desc") {
    saleProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (sortBy === "discount") {
    saleProducts.sort((a, b) => {
      const discA = a.discountPrice ? ((a.price - a.discountPrice) / a.price) : 0;
      const discB = b.discountPrice ? ((b.price - b.discountPrice) / b.price) : 0;
      return discB - discA;
    });
  }

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
        <Breadcrumb items={[{ label: "All Sales" }]} />
        
        <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] mb-10">
          Sale Products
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
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap w-full items-start gap-8">
          {loading ? (
            <div className="text-xl">Loading products...</div>
          ) : saleProducts.length === 0 ? (
            <div className="text-xl text-txtgrey">No sale products found.</div>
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
      </main>

      <Footer />
    </div>
  );
};
