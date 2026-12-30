import { type NextRequest, NextResponse } from "next/server";

import { findCaseStudy } from "@/data/case-studies";

/**
 * Sends unknown project addresses to the not-found page before rendering starts.
 * With Cache Components, a `notFound()` inside the page comes after the response
 * has begun, so a first visit would answer 200. See "Status codes" in the bundled
 * Next.js docs on `loading.js`.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (findCaseStudy(slug)) return NextResponse.next();

  // No route has this path, so Next.js answers with its 404 page and status.
  return NextResponse.rewrite(new URL("/_unknown-project", request.url));
}

export const config = { matcher: "/portfolio/:slug" };
