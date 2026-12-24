import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/src/utils/carData")) return "car-data";
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react-router-dom") || id.includes("node_modules/react/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/@supabase/")) return "vendor-supabase";
          if (id.includes("node_modules/@sanity/") || id.includes("node_modules/@portabletext/")) {
            return "vendor-sanity";
          }
          if (id.includes("node_modules/lucide-react") || id.includes("node_modules/@tanstack/react-query")) {
            return "vendor-ui";
          }
        },
      },
    },
  },
});
