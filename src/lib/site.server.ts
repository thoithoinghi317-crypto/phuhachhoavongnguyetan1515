import { getRequestHost } from "@tanstack/react-start/server";

/** Public origin of the current request, e.g. "https://example.com". */
export function requestOrigin(): string {
  const host = getRequestHost({ xForwardedHost: true });
  const local = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  return `${local ? "http" : "https"}://${host}`;
}
