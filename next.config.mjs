import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/Waskitha/:path*.mdx',
        destination: '/llms.mdx/Waskitha/:path*',
      },
    ];
  },
};

export default withMDX(config);
