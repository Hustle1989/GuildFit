import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/app-url";

export default function robots(): MetadataRoute.Robots {
  const base = appUrl();
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/trainers", "/programs", "/pricing"],
      disallow: ["/api/", "/dashboard", "/trainer", "/messages", "/sessions", "/billing", "/onboarding", "/payments"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
