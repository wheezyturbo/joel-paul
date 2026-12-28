import type { NextConfig } from 'next';
import { BASE } from './content/me';

// GitHub Pages serves plain files from /joel-paul, so the whole site is written out at build time.
const config: NextConfig = { output: 'export', basePath: BASE, trailingSlash: true, images: { unoptimized: true }, reactStrictMode: true, poweredByHeader: false };

export default config;
