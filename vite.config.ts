import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Tiffit — protein tiffin for campus life",
        short_name: "Tiffit",
        description:
          "Pre-order high-protein meals on campus, follow a weekly eating plan, and cook simple hostel recipes.",
        theme_color: "#1F8A4C",
        background_color: "#FAFAF7",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2,webp}"],
        globIgnores: ["**/*cyrillic*", "**/*greek*", "**/*vietnamese*"],
        navigateFallback: "/index.html",
      },
    }),
  ],
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
