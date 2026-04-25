/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // This allows Next.js to optimize and display images from Unsplash
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    // Optional: Improves quality for high-end luxury displays
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;