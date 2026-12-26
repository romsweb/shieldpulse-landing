import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    // Registrations are closed: old links to the beta form go to the home page.
    return [{ source: '/beta', destination: '/', permanent: false }];
  },
};

export default nextConfig;
