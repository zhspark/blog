import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Custom domains serve the site from the domain root.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
