
/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingExcludes: {
    '/api/create-race': [
      '../public/**/*',
      '../ZIPs/**/*',
      '../migration/**/*',
      '../imports/**/*',
      '../src/content/**/*',
    ],
  },
};

export default nextConfig;
