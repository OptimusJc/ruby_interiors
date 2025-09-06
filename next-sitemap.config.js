/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "http://localhost:3000",
  generateRobotsTxt: true, // also generate robots.txt
  sitemapSize: 5000, // splits sitemap if >5000 URLs
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/admin/*"], // optional
};
