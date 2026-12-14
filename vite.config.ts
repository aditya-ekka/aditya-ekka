import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://aditya-ekka.github.io/aditya-ekka/
export default defineConfig({
  base: "/aditya-ekka/",
  plugins: [react()],
});
