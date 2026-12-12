/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera o site estático na pasta "out" (Cloudflare Pages).
  output: "export",
  // Sem servidor não há otimização de imagem; serve os arquivos como estão.
  images: { unoptimized: true },
};

export default nextConfig;
