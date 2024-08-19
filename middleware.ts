import { NextResponse, type NextRequest } from "next/server";
import { getSession, isExpired } from "./lib/session";

export async function middleware(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session && !request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/auth/login", request.url));
    }

    if (session && request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    if (!request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/auth/login", request.url));
    } else {
      return NextResponse.next();
    }
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
