/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://citizenagriculture.in',
  generateRobotsTxt: true,
  outDir: './public/sitemap-agriculture', // keep separate folder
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
