import path from "node:path";
import { defineConfig } from "vite";
import { renderPortfolio } from "./client/portfolio/render.mjs";

const base = "/me/";
const root = path.resolve(import.meta.dirname, "client");

export default defineConfig({
  base,
  root,
  plugins: [
    {
      name: "portfolio-html",
      transformIndexHtml: {
        order: "pre",
        handler(_html, { filename }) {
          const language = path
            .relative(root, filename)
            .startsWith(`de${path.sep}`)
            ? "de"
            : "en";
          return renderPortfolio(language, base);
        },
      },
    },
  ],
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: [path.join(root, "index.html"), path.join(root, "de/index.html")],
    },
  },
  server: { host: "127.0.0.1", port: 3000 },
  preview: { host: "127.0.0.1" },
});
