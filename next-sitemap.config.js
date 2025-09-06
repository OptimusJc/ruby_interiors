/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://www.rubyinteriors.co.ke",
  generateRobotsTxt: true, // also generate robots.txt
  sitemapSize: 5000, // splits sitemap if >5000 URLs
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/admin/*"], // optional
};
