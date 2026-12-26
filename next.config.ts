/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * next.config.ts
 *
 * Responsabilidade:
 * Configurar imagens remotas, integração next-intl e encaminhamentos para a KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api-assets.clashofclans.com",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/koda/config/:path*",
        destination: "http://127.0.0.1:3100/config/:path*",
      },
      {
        source: "/koda/mercadopago",
        destination: "http://127.0.0.1:3100/webhooks/mercadopago",
      },
    ];
  },
};

export default withNextIntl(nextConfig);
