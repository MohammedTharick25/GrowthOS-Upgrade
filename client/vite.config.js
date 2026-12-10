import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { fileURLToPath } from "url";
export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: "autoUpdate",
    manifest: {
      id: "/", name: "GrowthOS", short_name: "GrowthOS", description: "A daily practice for the person you are becoming.",
      start_url: "/?source=pwa", scope: "/", display: "standalone", orientation: "portrait", lang: "en", categories: ["productivity", "lifestyle", "health"],
      background_color: "#090c1b", theme_color: "#090c1b",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
      shortcuts: [
        { name: "Plan my day", short_name: "Plan", url: "/plan", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }] },
        { name: "Evening review", short_name: "Review", url: "/review", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }] },
      ] },
    includeAssets: ["favicon.svg", "apple-touch-icon.png"],
    workbox: { navigateFallback: "/index.html", navigateFallbackDenylist: [/^\/api/], globPatterns: ["**/*.{js,css,html,png,svg}"] },
  })],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: { rollupOptions: { output: { manualChunks: { react: ["react", "react-dom", "react-router-dom"], data: ["@reduxjs/toolkit", "react-redux", "@tanstack/react-query", "axios"], motion: ["framer-motion"] } } } },
});
