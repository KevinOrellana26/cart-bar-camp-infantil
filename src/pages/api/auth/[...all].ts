import type { APIRoute } from "astro";
import { createAuth } from "../../../features/auth/_core/auth";

export const prerender = false;

export const ALL: APIRoute = ({ request }) => createAuth().handler(request);
