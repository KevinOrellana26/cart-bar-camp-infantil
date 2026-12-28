import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "@astrojs/cloudflare/entrypoints/server" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "bar-camp-infantil",
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["global_fetch_strictly_public"],
    entrypoint,
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ id: "5ea4d283-f8a2-47e0-9c1f-cdf94ff8e476" }),
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),
      ALLOW_SIGNUP: bindings.text("false"),
    },
    observability: {
      enabled: true,
    },
  },
});
