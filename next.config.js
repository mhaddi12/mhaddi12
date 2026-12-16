/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep canonical links in the document head, including on dynamic blog pages.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
};

module.exports = nextConfig;
