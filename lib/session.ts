import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getApiUrl, getErrorData } from "./utils";
import { logger } from "./logger";

export type JWTPayload = {
  id: number;
  email: string;
  clientId: string;
  iat: number;
  exp: number;
};

export const decodeJWT = (token: string): JWTPayload => {
  try {
    const data = jwtDecode<JWTPayload>(token);
    const payload = { ...data, id: (data as any).sub };

    return payload;
  } catch (error) {
    logger.error({ context: "session.ts, decodeJWT", data: { token } }, "Invalid JWT token");
    throw new Error("Invalid JWT token");
  }
};

export const setSession = (accessToken: string, refreshToken: string) => {
  try {
    const payload = decodeJWT(refreshToken);

    cookies().set("session", JSON.stringify({ access_token: accessToken, refresh_token: refreshToken }), {
      expires: new Date(payload.exp * 1000),
      httpOnly: true,
    });
  } catch (error) {
    logger.error({ context: "session.ts, setSession", error: getErrorData(error) }, "Failed to set session");
    throw new Error("Failed to set session");
  }
};

export const getSession = async (): Promise<NextResponse> => {
  try {
    const session = cookies().get("session")?.value;

    if (!session) {
      throw new Error("No session found");
    }

    const parsedSession = JSON.parse(session);
    const payload = decodeJWT(parsedSession.access_token);

    if (!parsedSession.refresh_token || isExpired(parsedSession.refresh_token)) {
      const res = NextResponse.next();
      res.cookies.delete("session");
      throw new Error("Session expired");
    }

    if (!parsedSession.access_token || isExpired(parsedSession.access_token)) {
      const res = NextResponse.next();
      try {
        const response = await fetch("http://localhost:3000/api/auth/refresh", {
          method: "POST",
          body: JSON.stringify({ refresh_token: parsedSession.refresh_token }),
          cache: "no-cache",
        });
        const body = await response.json();

        const res = NextResponse.json({ accessToken: body.access_token as string, user: payload });
        res.cookies.set({
          name: "session",
          value: JSON.stringify({
            access_token: body.access_token,
            refresh_token: body.refresh_token,
          }),
          httpOnly: true,
          expires: new Date(payload.exp * 1000),
        });

        return res;
      } catch (error) {
        logger.warn(
          {
            context: "session.ts, getSession",
            data: { error },
          },
          "Failed to refresh session"
        );
        res.cookies.delete("session");
        throw new Error("Failed to refresh session");
      }
    }

    return NextResponse.json({
      accessToken: parsedSession.access_token,
      user: payload,
    });
  } catch (error) {
    logger.error({ context: "session.ts, getSession", error: getErrorData(error) }, "Error getting session");
    throw new Error("Error getting session");
  }
};

export const isExpired = (token: string): boolean => {
  const payload = decodeJWT(token);
  if (!payload) {
    return true;
  }
  return payload.exp * 1000 < Date.now();
};
