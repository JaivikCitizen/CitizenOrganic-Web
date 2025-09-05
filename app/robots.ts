import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/Admin", "/thank-you"],
    },
    sitemap: [
      "https://citizenjaivik.com/sitemap.xml",
      "https://citizenagriculture.in/sitemap.xml",
    ],
    host: "https://citizenjaivik.com",
  };
}
