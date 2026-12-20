import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const VENDOR_CHUNKS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ["vendor-flow", ["@xyflow/"]],
  ["vendor-editor", ["@monaco-editor/", "monaco-editor/"]],
  ["vendor-markdown", ["react-markdown/", "remark-", "unified/", "micromark", "mdast", "hast", "unist", "vfile"]],
  ["vendor-router", ["react-router", "@remix-run/router"]],
  ["vendor-query", ["@tanstack/"]],
  ["vendor-sentry", ["@sentry/"]],
  ["vendor-qrcode", ["qrcode"]],
  ["vendor-ui", ["sonner/"]],
  ["vendor-react", ["react/", "react-dom/", "scheduler/"]],
];

function manualChunks(id: string): string | undefined {
  if (!id.includes("node_modules")) return undefined;
  for (const [chunk, packages] of VENDOR_CHUNKS) {
    if (packages.some((pkg) => id.includes(pkg))) return chunk;
  }
  return undefined;
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: { manualChunks },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    globals: true,
    css: false,
  },
});
