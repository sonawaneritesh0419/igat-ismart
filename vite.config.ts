import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  build: {
    rolldownOptions: {
      output: {
        // Libraries are stored in separate files, so the browser can reuse cached libraries even when the app changes.
        codeSplitting: {
          groups: [
            { name: "vendor-react", test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/ },
            { name: "vendor-ui", test: /node_modules[\\/](@base-ui|@floating-ui|lucide-react|sonner|tailwind-merge|clsx|class-variance-authority)[\\/]/ },
            { name: "vendor-data", test: /node_modules[\\/](@reduxjs|react-redux|redux|immer|reselect|@tanstack|axios|zod|react-hook-form|@hookform)[\\/]/ },
          ],
        },
      },
    },
  },
});
