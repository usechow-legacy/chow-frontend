import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getApiUrl } from "./utils";
import { logger } from "./logger";

export type JWTPayload = {
  id: number;
  email: string;
  clientId: string;
  iat: number;
  exp: number;
};

export const decodeJWT = (token: string): JWTPayload | null => {
  try {
    const payload = jwtDecode<JWTPayload>(token);
    return { ...payload, id: (payload as any).sub };
  } catch (error) {
    logger.error({ context: "session.ts, decodeJWT", data: { token } }, "Invalid JWT token");
    throw new Error("Invalid JWT token");
  }
};

export const setSession = (accessToken: string, refreshToken: string) => {
  const payload = decodeJWT(refreshToken);

  if (!payload) {
    throw new Error("Invalid JWT token");
  }

  cookies().set("session", JSON.stringify({ access_token: accessToken, refresh_token: refreshToken }), {
    expires: new Date(payload.exp * 1000),
    httpOnly: true,
  });
};

export const getSession = async (): Promise<{
  accessToken: string;
  user: JWTPayload;
}> => {
  try {
    const session = cookies().get("session")?.value;

    if (!session) {
      throw new Error("No session found");
    }

    const parsedSession = JSON.parse(session);
    const payload = decodeJWT(parsedSession.access_token);

    if (!payload) {
      logger.error({ context: "session.ts, getSession", data: { payload } }, "Invalid JWT token");
      throw new Error("Invalid JWT token");
    }

    if (!parsedSession.refresh_token || isExpired(parsedSession.refresh_token)) {
      const res = NextResponse.next();
      res.cookies.delete("session");
      throw new Error("Session expired");
    }

    if (!parsedSession.access_token || isExpired(parsedSession.access_token)) {
      const res = NextResponse.next();
      try {
        const response = await fetch(getApiUrl("/auth/refresh"), {
          method: "POST",
          headers: {
            Authorization: `Bearer ${parsedSession.refresh_token}`,
          },
        });
        const data = await response.json();
        const payload = decodeJWT(data.refresh_token);
        if (!payload) {
          throw new Error("Invalid JWT token");
        }
        res.cookies.set({
          name: "session",
          value: JSON.stringify({
            access_token: data.access_token,
            refresh_token: data.refresh_token,
          }),
          httpOnly: true,
          expires: new Date(payload.exp * 1000),
        });

        return { accessToken: data.access_token, user: payload };
      } catch (error) {
        res.cookies.delete("session");
        throw new Error("Failed to refresh session");
      }
    }

    return {
      accessToken: parsedSession.access_token,
      user: payload,
    };
  } catch (error) {
    logger.error({ context: "session.ts, getSession", data: { error } }, "Error getting session");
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
