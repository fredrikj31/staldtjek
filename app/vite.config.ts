import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  envDir: "../",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@shadcn-ui": path.resolve(__dirname, "./src/shadcn-ui"),
      "@/components/ui": path.resolve(__dirname, "./src/shadcn-ui/components/ui"),
      "@/lib": path.resolve(__dirname, "./src/shadcn-ui/lib"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
