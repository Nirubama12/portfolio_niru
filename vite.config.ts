import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If the repo is named <username>.github.io, the site lives at the root ("/").
// For any other repo name, set BASE_PATH to "/<repo-name>/" (the deploy workflow does this).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? "/",
  server: { port: 5173 },
});
