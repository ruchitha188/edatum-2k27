export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://edatum2k27.pragati.ac.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
