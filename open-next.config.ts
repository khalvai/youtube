import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No ISR / revalidation on this site, so no extra cache storage (R2/KV) is needed.
export default defineCloudflareConfig();
