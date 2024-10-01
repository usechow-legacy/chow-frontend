import { logger } from "@/lib/logger";
import { decodeJWT } from "@/lib/session";
import { getApiUrl } from "@/lib/utils";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("session");
  const session = cookies().get("session");

  return Response.json({ token, session });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const refreshToken = body.refresh_token;

  const response = await fetch(getApiUrl("/auth/refresh"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
  const data = await response.json();

  if (!response.ok) {
    logger.error(
      {
        context: "session.ts, getSession",
        data: { status: response.status, body: data },
      },
      "Failed to refresh session"
    );
    return new Response(JSON.stringify({ message: data.message || "Failed to refresh session", error: data }), {
      status: data.statusCode || 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
  const payload = decodeJWT(data.refresh_token);

  const res = NextResponse.json(data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  res.cookies.set({
    name: "session",
    value: JSON.stringify({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
    }),
    httpOnly: false,
    expires: new Date(payload.exp * 1000),
  });

  return res;
}
