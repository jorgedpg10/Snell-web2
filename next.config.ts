import type { NextConfig } from "next";

// Exportación 100% estática: genera la carpeta `out/` lista para S3 + CloudFront o Amplify.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
