import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative assets work on both the custom domain and the /blog project path.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
