import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact({ reactCompiler: true })],
  source: {
    entry: { index: "./src/index.tsx" },
    alias: { "@": "./src" },
  },
  server: { port: 3000 },
  output: {
    distPath: { root: "dist" },
    filenameHash: true,
  },
});
