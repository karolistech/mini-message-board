import { defineConfig } from "vite";

export default defineConfig({
  base: "/mini-message-board/",

  build: {
    assetsInlineLimit: 0
  },

  server: {
    proxy: { "/api": "http://localhost:3000/" }
  }
});
