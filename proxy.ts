/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * proxy.ts
 *
 * Responsabilidade:
 * Aplicar o roteamento localizado preservando as exclusões de endpoints e assets.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|koda/config|koda/mercadopago|.*\\..*).*)",
  ],
};
