import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (error, _request, context) => {
  const digest = error instanceof Error && "digest" in error ? error.digest : undefined;
  console.error(JSON.stringify({
    event: "web_error", code: "server", route: context.routePath,
    type: context.routeType, digest: typeof digest === "string" && /^\d+$/.test(digest) ? digest : undefined,
  }));
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { alertOperator } = await import("./lib/monitor");
    await alertOperator("server");
  }
};
