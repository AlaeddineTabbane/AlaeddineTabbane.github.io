/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is a folder of static files, published on GitHub Pages.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // English and French each have their own root layout (for <html lang>),
  // so the 404 page has to be a standalone document.
  experimental: { globalNotFound: true },
};

export default nextConfig;
