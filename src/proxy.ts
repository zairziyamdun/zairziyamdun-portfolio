import createMiddleware from "next-intl/middleware";
import { routing } from "@/shared/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Всё, кроме API, служебных путей Next и файлов с расширением.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
