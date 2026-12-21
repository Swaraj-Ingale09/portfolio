import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Deliberately does NOT mention the owner dashboard: a `Disallow`
        // entry would advertise that the path exists. The route serves a
        // plain 404 to everyone without an entry key, and the dashboard's
        // own metadata carries `noindex`, so crawling protection comes from
        // the response itself rather than from robots.txt.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
