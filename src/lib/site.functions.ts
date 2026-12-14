import { createServerFn } from "@tanstack/react-start";
import { requestOrigin } from "./site.server";

// Share images must be absolute URLs, and the site's address is only known per request.
export const getSiteOrigin = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return { origin: requestOrigin() };
  } catch {
    return { origin: null };
  }
});
