import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const themeColor = "#16a34a";

// https://vite.dev/config/
export default defineConfig({
  envDir: "../",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Ask before activating a new version, so an update never reloads the
      // page while someone is filling in a check.
      registerType: "prompt",
      includeAssets: ["favicon.ico", "icon.svg", "apple-touch-icon-180x180.png"],
      manifest: {
        id: "/",
        name: "Staldtjek",
        short_name: "Staldtjek",
        description: "Hold styr på dagens tjek af gårdens områder og dyr.",
        lang: "da",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: themeColor,
        background_color: "#ffffff",
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Precache the app shell so the installed app opens without a
        // connection. Appwrite API calls are not cached: data and saving a
        // check always go to the network.
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
        navigateFallback: "index.html",
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  resolve: {
    alias: {
      "@shadcn-ui": path.resolve(__dirname, "./src/shadcn-ui"),
      "@/components/ui": path.resolve(__dirname, "./src/shadcn-ui/components/ui"),
      "@/lib": path.resolve(__dirname, "./src/shadcn-ui/lib"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
