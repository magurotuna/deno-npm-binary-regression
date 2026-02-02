import * as esbuild from "https://deno.land/x/esbuild@v0.27.2/mod.js";
await esbuild.initialize({});
console.log("esbuild initialized successfully");
esbuild.stop();
