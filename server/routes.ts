import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const categories = [
  { id: 1, title: "Fertilizer", image: "/figmaAssets/img-4.png" },
  { id: 2, title: "Protective products and septic tanks", image: "/figmaAssets/img-5.png" },
  { id: 3, title: "Planting material", image: "/figmaAssets/img-6.png" },
  { id: 4, title: "Tools and equipment", image: "/figmaAssets/img-7.png" },
];

const products = [
  {
    id: 1,
    title: "Decorative forged bridge",
    price: 1000,
    discountPrice: 500,
    image: "/figmaAssets/img.png",
    categoryId: 4,
    description: "Beautiful decorative forged bridge for your garden. Perfect for creating a charming pathway over small streams or as a decorative element in your landscape design.",
  },
  {
    id: 2,
    title: "Flower basket",
    price: 150,
    discountPrice: 100,
    image: "/figmaAssets/img-1.png",
    categoryId: 3,
    description: "Elegant flower basket perfect for displaying your favorite plants. Made from durable materials that withstand outdoor conditions.",
  },
  {
    id: 3,
    title: "Aquarium lock",
    price: 200,
    discountPrice: 150,
    image: "/figmaAssets/img-2.png",
    categoryId: 4,
    description: "Decorative aquarium lock adds a medieval touch to any garden or aquarium setup. Highly detailed craftsmanship.",
  },
  {
    id: 4,
    title: "Secateurs",
    price: 240,
    discountPrice: 199,
    image: "/figmaAssets/img-3.png",
    categoryId: 4,
    description: "Professional-grade secateurs for precise pruning. Ergonomic design reduces hand fatigue during extended use.",
  },
  {
    id: 5,
    title: "Organic Fertilizer Mix",
    price: 45,
    discountPrice: null,
    image: "/figmaAssets/img-4.png",
    categoryId: 1,
    description: "Premium organic fertilizer blend suitable for all types of plants. Slow-release formula for lasting nutrition.",
  },
  {
    id: 6,
    title: "Plant Protection Spray",
    price: 28,
    discountPrice: 22,
    image: "/figmaAssets/img-5.png",
    categoryId: 2,
    description: "Effective plant protection spray that guards against common pests and diseases. Safe for use on edible plants.",
  },
  {
    id: 7,
    title: "Rose Bush Starter Kit",
    price: 85,
    discountPrice: null,
    image: "/figmaAssets/img-6.png",
    categoryId: 3,
    description: "Complete starter kit for growing beautiful roses. Includes young plant, soil mix, and care instructions.",
  },
  {
    id: 8,
    title: "Garden Spade",
    price: 55,
    discountPrice: null,
    image: "/figmaAssets/img-7.png",
    categoryId: 4,
    description: "Heavy-duty garden spade with ergonomic handle. Perfect for digging, edging, and transplanting.",
  },
  {
    id: 9,
    title: "Nitrogen Booster",
    price: 32,
    discountPrice: 25,
    image: "/figmaAssets/img-4.png",
    categoryId: 1,
    description: "Fast-acting nitrogen supplement for greener, healthier lawns and plants.",
  },
  {
    id: 10,
    title: "Pest Control Granules",
    price: 38,
    discountPrice: null,
    image: "/figmaAssets/img-5.png",
    categoryId: 2,
    description: "Long-lasting pest control granules that protect your garden for up to 3 months.",
  },
  {
    id: 11,
    title: "Herb Garden Collection",
    price: 65,
    discountPrice: 52,
    image: "/figmaAssets/img-6.png",
    categoryId: 3,
    description: "Collection of 6 popular culinary herbs ready for planting. Includes basil, thyme, rosemary, and more.",
  },
  {
    id: 12,
    title: "Watering Can Deluxe",
    price: 42,
    discountPrice: null,
    image: "/figmaAssets/img-7.png",
    categoryId: 4,
    description: "Premium watering can with detachable rose head. 10-liter capacity for fewer refills.",
  },
];

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/categories", (req, res) => {
    res.json(categories);
  });

  app.get("/api/categories/:id", (req, res) => {
    const category = categories.find(c => c.id === parseInt(req.params.id));
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });

  app.get("/api/products", (req, res) => {
    const { categoryId, sale } = req.query;
    let filteredProducts = [...products];
    
    if (categoryId) {
      filteredProducts = filteredProducts.filter(p => p.categoryId === parseInt(categoryId as string));
    }
    
    if (sale === "true") {
      filteredProducts = filteredProducts.filter(p => p.discountPrice !== null);
    }
    
    res.json(filteredProducts);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  app.post("/api/discount", (req, res) => {
    const { name, phone, email } = req.body;
    res.json({ success: true, message: "Discount code sent to your email!" });
  });

  app.post("/api/orders", (req, res) => {
    const { items, customer } = req.body;
    res.json({ success: true, orderId: Date.now(), message: "Order placed successfully!" });
  });

  const httpServer = createServer(app);

  return httpServer;
}
