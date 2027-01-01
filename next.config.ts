import type { NextConfig } from "next";

// PREVIEW=1 прави статична верзија за преглед, без сервер и без онлајн резервации.
const preview = process.env.PREVIEW === "1";

const nextConfig: NextConfig = preview
  ? { output: "export", images: { unoptimized: true } }
  : {
      images: { formats: ["image/avif", "image/webp"] },
      async redirects() {
        return [{ source: "/", destination: "/mk", permanent: false }];
      },
    };

export default nextConfig;
