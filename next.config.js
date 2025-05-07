/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'res.cloudinary.com',
          pathname: '/djavbue37/**',
        },
      ],
    },
  };
  
  module.exports = nextConfig;
  