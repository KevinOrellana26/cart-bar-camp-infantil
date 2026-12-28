import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/features/shared/schema.ts",
  out: "./migrations",
});
