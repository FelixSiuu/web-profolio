import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Partial Prerendering: static shell at build, uncached holes stream per request.
  // partialPrefetching is not part of Next.js 16.2.
  cacheComponents: true,
  logging: {
    fetches: {
      fullUrl: true
    }
  }
}

export default nextConfig
