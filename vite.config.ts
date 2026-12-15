import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
import { globSync } from "glob";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1000,

    rollupOptions: {
      input: {
        index: fileURLToPath(new URL("./index.html", import.meta.url)),

        ...Object.fromEntries(
          globSync("src/app/**/*.html").map((file) => {
            const name = file.replace("src/app/", "").replace(".html", "");

            return [name, fileURLToPath(new URL(`./${file}`, import.meta.url))];
          }),
        ),
      },

      output: {
        codeSplitting: true,
      },
    },
  },
});
