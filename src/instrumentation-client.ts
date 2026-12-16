if (process.env.NODE_ENV === "production") {
  const reported = new Set<string>();
  function report(code: string) {
    if (reported.has(code)) return;
    reported.add(code);
    void fetch("/api/errors?code=" + code, {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
    }).catch(() => {});
  }

  window.addEventListener("error", event => {
    if (event.filename?.startsWith(location.origin + "/_next/")) report("javascript");
  });
  window.addEventListener("unhandledrejection", () => report("promise"));
  window.addEventListener("contact-network-error", () => report("contact-network"));
}
