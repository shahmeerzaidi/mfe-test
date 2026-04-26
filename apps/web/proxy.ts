import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Example Edge middleware that routes quickly based on path prefix.
// Deploy this to an Edge-capable platform (Vercel, Cloudflare).
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Fast checks at the edge to route zones.
  if (pathname.startsWith("/blog")) {
    // Could rewrite to a remote or set headers used by origin routing
    const url = req.nextUrl.clone();
    url.pathname = pathname; // keep same, but this is where you'd rewrite
    // Example: add a header so origin knows which zone to render
    const res = NextResponse.next();
    res.headers.set("x-mfe-zone", "blog");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*", "/shop/:path*", "/(.*)"],
};
