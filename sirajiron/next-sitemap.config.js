module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.sirajiron.com.bd",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  exclude: ["/admin/*"],
};
