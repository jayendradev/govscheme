import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function withSlash(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/(en|mr)(?=\/|$)/);
  const headers = new Headers(request.headers);

  if (match) {
    const locale = match[1];
    const stripped = withSlash(pathname.slice(match[0].length) || "/");
    headers.set("x-yb-lang", locale);
    headers.set("x-yb-path", stripped);
    return NextResponse.next({ request: { headers } });
  }

  headers.set("x-yb-lang", "hi");
  headers.set("x-yb-path", withSlash(pathname || "/"));
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
