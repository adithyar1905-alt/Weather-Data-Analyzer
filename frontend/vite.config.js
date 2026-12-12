import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://weather-data-analyzer-backend.onrender.com",
        changeOrigin: true,
      },
    },
  },
});
