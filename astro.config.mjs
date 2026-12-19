import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const siteUrl = process.env.PUBLIC_SITE_URL || "https://strikeschoolgolf.com";

export default defineConfig({
  site: siteUrl,
  output: "static",
  integrations: [
    sitemap({
      // Pages declare canonicals without a trailing slash (e.g. /driver),
      // so list those same URLs in the sitemap instead of /driver/.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== "/" && url.pathname.endsWith("/")) {
          url.pathname = url.pathname.replace(/\/+$/, "");
          item.url = url.toString();
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
