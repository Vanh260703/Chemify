import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất bản build tối giản cho Docker: chỉ gồm file runtime cần thiết + server.js
  output: "standalone",
  images: {
    // QR VietQR lấy từ domain ngoài → cho phép tối ưu/hiển thị
    remotePatterns: [{ protocol: "https", hostname: "img.vietqr.io" }],
  },
  // Next 16 chặn cross-origin tới /_next/* của dev server (kể cả HMR websocket).
  // Khi mở qua tunnel Cloudflare (*.trycloudflare.com) sẽ bị 403 → cho phép ở đây.
  // Chỉ ảnh hưởng chế độ dev; production không bị.
  allowedDevOrigins: ["*.trycloudflare.com"],
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
