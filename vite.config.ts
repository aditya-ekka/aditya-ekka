import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://<username>.github.io/Portfolio/
// For a user-site root (https://<username>.github.io/) change base to "/".
export default defineConfig({
  base: "/Portfolio/",
  plugins: [react()],
});
