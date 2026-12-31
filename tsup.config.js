export default [
  {
    entry: ["src/index.ts"],
    format: ["cjs", "esm", "iife"],
    dts: true,
    minify: true,
    clean: false,
    platform: "browser",
    globalName: "hanafudaJS",
    outExtension({ format }) {
      return {
        js: format === "iife" ? ".min.js" : format === "esm" ? ".mjs" : ".js",
      }
    },
    treeshake: true,
    bundle: true,
    sourcemap: true,
  },
  {
    entry: {
      core: "src/core/index.ts",
      scoring: "src/scoring/index.ts",
      koikoi: "src/koikoi/index.ts",
    },
    format: ["cjs", "esm"],
    dts: true,
    minify: true,
    clean: false,
    platform: "neutral",
    outExtension({ format }) {
      return {
        js: format === "esm" ? ".mjs" : ".js",
      }
    },
    treeshake: true,
    bundle: true,
    sourcemap: true,
  },
]
