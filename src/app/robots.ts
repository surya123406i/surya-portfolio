import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${PROFILE.contacts.siteUrl}/sitemap.xml`,
  };
}
