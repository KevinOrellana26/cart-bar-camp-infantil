import { env } from "cloudflare:workers";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { createDb } from "../../shared/db";
import * as schema from "../../shared/schema";

export const createAuth = () =>
  betterAuth({
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    database: drizzleAdapter(createDb(), { provider: "sqlite", schema }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: String(env.ALLOW_SIGNUP) !== "true",
    },
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
  });
