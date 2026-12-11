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
        // Libraries vegalya files madhe: app badlala tari browser cache madhil libraries vaparto
        codeSplitting: {
          groups: [
            { name: "vendor-react", priority: 10, test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/ },
            { name: "vendor-ui", priority: 10, test: /node_modules[\\/](@base-ui|@floating-ui|lucide-react|sonner|tailwind-merge|clsx|class-variance-authority)[\\/]/ },
            // Home che charts (Recharts aani tyachya d3 libraries) – fakt Home la lagtat.
            // priority sarvat kami: React / Redux sarkhya libraries aadhi tyanchya group madhe jatat.
            { name: "vendor-charts", priority: 1, test: /node_modules[\\/](recharts|d3-[a-z-]+|victory-vendor|react-is|es-toolkit|decimal\.js-light|eventemitter3|internmap|tiny-invariant)[\\/]/ },
            { name: "vendor-data", priority: 10, test: /node_modules[\\/](@reduxjs|react-redux|redux|immer|reselect|use-sync-external-store|@tanstack|axios|zod|react-hook-form|@hookform)[\\/]/ },
          ],
        },
      },
    },
  },
});
