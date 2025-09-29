/** @type {import('next').NextConfig} */
const nextConfig = {
  // Modern Next.js 15 stable configuration
  experimental: {
    // Enable optimistic Client Components state while React is hydrating
    optimisticClientCache: true,
  },
  // Optimized image configuration
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  // Webpack customizations
  webpack: (config, { dev, isServer }) => {
    // Add any custom webpack configurations here
    return config
  },
  // Performance optimizations
  poweredByHeader: false,
  reactStrictMode: true,
  // TypeScript configuration
  typescript: {
    // Enable type checking during build
    ignoreBuildErrors: false,
  },
  eslint: {
    // Only run ESLint on these directories during build
    dirs: ['app', 'src', 'components', 'lib'],
  },
}

module.exports = nextConfig
