import type { NextRequest } from "next/server";

const lastReport = new Map<string, number>();

export function POST(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (request.headers.get("origin") !== request.nextUrl.origin ||
      !code || !["javascript", "promise", "contact-network"].includes(code)) {
    return new Response(null, { status: 400 });
  }
  const now = Date.now();
  if (now - (lastReport.get(code) ?? 0) > 30_000) {
    lastReport.set(code, now);
    console.error(JSON.stringify({ event: "web_error", source: "browser", code }));
  }
  return new Response(null, { status: 204 });
}
