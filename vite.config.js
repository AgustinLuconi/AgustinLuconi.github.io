import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" → funciona en AgustinLuconi.github.io y también en /<repo>/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
