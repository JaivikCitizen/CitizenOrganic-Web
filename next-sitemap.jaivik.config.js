/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://citizenjaivik.com',
  generateRobotsTxt: true,
  outDir: './public/sitemap-jaivik', // separate folder
  exclude: ['/cart', '/checkout', '/Admin/*', '/thank-you'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/checkout', '/Admin', '/thank-you'],
      },
    ],
  },
};
