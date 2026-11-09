import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The public website of AtrioNovo: a static site, served
// on atrionovo.com.
export default defineConfig({
  site: "https://www.atrionovo.com",
  integrations: [sitemap()],
});
