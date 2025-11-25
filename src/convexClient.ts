// convexClient.ts
import { ConvexHttpClient } from "convex/browser";
import { api } from "convex/_generated/api.js";

const client = new ConvexHttpClient(process.env.CONVEX_URL!);

export { client, api };
