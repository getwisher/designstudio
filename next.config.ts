import type { NextConfig } from "next";

const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = isStatic
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      // next/image не добавляет basePath к строковым src — это делает свой загрузчик
      images: { loader: "custom", loaderFile: "./lib/static-image-loader.ts" },
    }
  : {};

export default nextConfig;
