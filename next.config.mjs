/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['mongodb'],
  async redirects() {
    return [
      { source: '/results', destination: '/case-studies', permanent: true },
      { source: '/gmb-optimization', destination: '/services/google-business-profile', permanent: true },
      { source: '/services/seo-audit', destination: '/seo-audit', permanent: true },
    ];
  },
};
export default nextConfig;
