// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";
var categories = [
  { id: 1, title: "Fertilizer", image: "/figmaAssets/img-4.png" },
  { id: 2, title: "Protective products and septic tanks", image: "/figmaAssets/img-5.png" },
  { id: 3, title: "Planting material", image: "/figmaAssets/img-6.png" },
  { id: 4, title: "Tools and equipment", image: "/figmaAssets/img-7.png" }
];
var products = [
  {
    id: 1,
    title: "Decorative forged bridge",
    price: 1e3,
    discountPrice: 500,
    image: "/figmaAssets/img.png",
    categoryId: 4,
    description: "Beautiful decorative forged bridge for your garden. Perfect for creating a charming pathway over small streams or as a decorative element in your landscape design."
  },
  {
    id: 2,
    title: "Flower basket",
    price: 150,
    discountPrice: 100,
    image: "/figmaAssets/img-1.png",
    categoryId: 3,
    description: "Elegant flower basket perfect for displaying your favorite plants. Made from durable materials that withstand outdoor conditions."
  },
  {
    id: 3,
    title: "Aquarium lock",
    price: 200,
    discountPrice: 150,
    image: "/figmaAssets/img-2.png",
    categoryId: 4,
    description: "Decorative aquarium lock adds a medieval touch to any garden or aquarium setup. Highly detailed craftsmanship."
  },
  {
    id: 4,
    title: "Secateurs",
    price: 240,
    discountPrice: 199,
    image: "/figmaAssets/img-3.png",
    categoryId: 4,
    description: "Professional-grade secateurs for precise pruning. Ergonomic design reduces hand fatigue during extended use."
  },
  {
    id: 5,
    title: "Organic Fertilizer Mix",
    price: 45,
    discountPrice: null,
    image: "/figmaAssets/img-4.png",
    categoryId: 1,
    description: "Premium organic fertilizer blend suitable for all types of plants. Slow-release formula for lasting nutrition."
  },
  {
    id: 6,
    title: "Plant Protection Spray",
    price: 28,
    discountPrice: 22,
    image: "/figmaAssets/img-5.png",
    categoryId: 2,
    description: "Effective plant protection spray that guards against common pests and diseases. Safe for use on edible plants."
  },
  {
    id: 7,
    title: "Rose Bush Starter Kit",
    price: 85,
    discountPrice: null,
    image: "/figmaAssets/img-6.png",
    categoryId: 3,
    description: "Complete starter kit for growing beautiful roses. Includes young plant, soil mix, and care instructions."
  },
  {
    id: 8,
    title: "Garden Spade",
    price: 55,
    discountPrice: null,
    image: "/figmaAssets/img-7.png",
    categoryId: 4,
    description: "Heavy-duty garden spade with ergonomic handle. Perfect for digging, edging, and transplanting."
  },
  {
    id: 9,
    title: "Nitrogen Booster",
    price: 32,
    discountPrice: 25,
    image: "/figmaAssets/img-4.png",
    categoryId: 1,
    description: "Fast-acting nitrogen supplement for greener, healthier lawns and plants."
  },
  {
    id: 10,
    title: "Pest Control Granules",
    price: 38,
    discountPrice: null,
    image: "/figmaAssets/img-5.png",
    categoryId: 2,
    description: "Long-lasting pest control granules that protect your garden for up to 3 months."
  },
  {
    id: 11,
    title: "Herb Garden Collection",
    price: 65,
    discountPrice: 52,
    image: "/figmaAssets/img-6.png",
    categoryId: 3,
    description: "Collection of 6 popular culinary herbs ready for planting. Includes basil, thyme, rosemary, and more."
  },
  {
    id: 12,
    title: "Watering Can Deluxe",
    price: 42,
    discountPrice: null,
    image: "/figmaAssets/img-7.png",
    categoryId: 4,
    description: "Premium watering can with detachable rose head. 10-liter capacity for fewer refills."
  }
];
async function registerRoutes(app2) {
  app2.get("/api/categories", (req, res) => {
    res.json(categories);
  });
  app2.get("/api/categories/:id", (req, res) => {
    const category = categories.find((c) => c.id === parseInt(req.params.id));
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });
  app2.get("/api/products", (req, res) => {
    const { categoryId, sale } = req.query;
    let filteredProducts = [...products];
    if (categoryId) {
      filteredProducts = filteredProducts.filter((p) => p.categoryId === parseInt(categoryId));
    }
    if (sale === "true") {
      filteredProducts = filteredProducts.filter((p) => p.discountPrice !== null);
    }
    res.json(filteredProducts);
  });
  app2.get("/api/products/:id", (req, res) => {
    const product = products.find((p) => p.id === parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });
  app2.post("/api/discount", (req, res) => {
    const { name, phone, email } = req.body;
    res.json({ success: true, message: "Discount code sent to your email!" });
  });
  app2.post("/api/orders", (req, res) => {
    const { items, customer } = req.body;
    res.json({ success: true, orderId: Date.now(), message: "Order placed successfully!" });
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const portEnv = process.env.PORT;
  const port = portEnv ? Number(portEnv) : 3e3;
  const host = process.env.HOST || "127.0.0.1";
  server.listen({ port, host }, () => {
    log(`serving on port ${port}`);
  });
})();
