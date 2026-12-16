import { NextRequest, NextResponse } from "next/server";

const locales = ["es", "en", "ro"] as const;
type Locale = (typeof locales)[number];

const cookieOptions = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  if (isLocale(saved)) return saved;

  const requested = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((item) => {
      const [tag, quality] = item.trim().split(";q=");
      return { language: tag.split("-")[0].toLowerCase(), quality: Number(quality ?? 1) };
    })
    .sort((a, b) => b.quality - a.quality);

  return (requested.find((item) => isLocale(item.language))?.language as Locale | undefined) ?? "es";
}

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set("NEXT_LOCALE", locale, cookieOptions);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/").filter(Boolean)[0];

  if (isLocale(firstSegment)) {
    const rest = pathname.slice(firstSegment.length + 1).replace(/^\/+/, "");
    const unprefixedPath = rest ? `/${rest}` : "/";

    if (firstSegment === "es") {
      const destination = request.nextUrl.clone();
      destination.pathname = unprefixedPath;
      return withLocaleCookie(NextResponse.redirect(destination), "es");
    }

    return withLocaleCookie(NextResponse.next(), firstSegment);
  }

  const locale = preferredLocale(request);
  if (locale !== "es") {
    const destination = request.nextUrl.clone();
    destination.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
    return withLocaleCookie(NextResponse.redirect(destination), locale);
  }

  const destination = request.nextUrl.clone();
  destination.pathname = pathname === "/" ? "/es" : `/es${pathname}`;
  return withLocaleCookie(NextResponse.rewrite(destination), "es");
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|sitemap.xml|robots.txt|llms.txt|.*\\..*).*)",
  ],
};
