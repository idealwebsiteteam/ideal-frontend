/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    images: {
        domains: ['api.growthgrids.com', 'assets.aceternity.com', 'img.idealcoffeemachines.com'],
        deviceSizes: [550, 768, 1080, 1362],
    },
    cacheMaxMemorySize: 0,
    eslint: {
        // Warning: This allows production builds to successfully complete even if
        // your project has ESLint errors.
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    webpack: (
        config,
        { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
    ) => {
        if (config.cache && !dev) {
            config.cache = Object.freeze({
                type: 'memory',
            })
        }
        // Important: return the modified config
        return config
    },
};

export default nextConfig;
