import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "bar-camp-infantil",
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["global_fetch_strictly_public"],
  },
});
