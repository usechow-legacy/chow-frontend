import { NextResponse, type NextRequest } from "next/server";
import { getSession, isExpired } from "./lib/session";

export function middleware(request: NextRequest) {
  const session = getSession(request);

  if (!session && !request.nextUrl.pathname.startsWith("/auth/login")) {
    return Response.redirect(new URL("/auth/login", request.url));
  }

  if (session && request.nextUrl.pathname.startsWith("/auth")) {
    return Response.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
