const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.ts',
    deviceSizes: [480, 960, 1600, 2048],
    imageSizes: [160, 320],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  compiler: {
    styledComponents: true,
  },
  trailingSlash: true,
  // Expose public environment variables
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://camilalonart.com',
    NEXT_PUBLIC_WEDDING_FORM_URL: process.env.NEXT_PUBLIC_WEDDING_FORM_URL || '',
    NEXT_PUBLIC_PET_FORM_URL: process.env.NEXT_PUBLIC_PET_FORM_URL || '',
    NEXT_PUBLIC_FORMSPREE_ART_CONTACT_ID: process.env.NEXT_PUBLIC_FORMSPREE_ART_CONTACT_ID || '',
    NEXT_PUBLIC_FORMSPREE_WEDDINGS_ID: process.env.NEXT_PUBLIC_FORMSPREE_WEDDINGS_ID || '',
    NEXT_PUBLIC_FORMSPREE_BABY_FAMILY_ID: process.env.NEXT_PUBLIC_FORMSPREE_BABY_FAMILY_ID || '',
    NEXT_PUBLIC_FORMSPREE_HEADSHOTS_ID: process.env.NEXT_PUBLIC_FORMSPREE_HEADSHOTS_ID || '',
    NEXT_PUBLIC_FORMSPREE_PETS_ID: process.env.NEXT_PUBLIC_FORMSPREE_PETS_ID || '',
  },
  // Ensure static files are copied to output
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

module.exports = phase => ({
  ...nextConfig,
  // Next 14 dev misreports dynamicParams:false as missing generateStaticParams in export mode.
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : 'export',
});