import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // статические файлы в папке out/, сервер не нужен
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
