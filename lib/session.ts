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
    logger.debug({ context: "session.ts, decodeJWT", data: { token } }, "Decoding JWT payload");

    const data = jwtDecode<JWTPayload>(token);
    const payload = { ...data, id: (data as any).sub };

    logger.debug({ context: "session.ts, decodeJWT", data: { payload } }, "Decoded JWT payload");

    return payload;
  } catch (error) {
    logger.error({ context: "session.ts, decodeJWT", data: { token } }, "Invalid JWT token");
    throw new Error("Invalid JWT token");
  }
};

export const setSession = (accessToken: string, refreshToken: string) => {
  try {
    logger.debug({ context: "session.ts, setSession", data: { accessToken, refreshToken } }, "Setting session");
    const payload = decodeJWT(refreshToken);

    cookies().set("session", JSON.stringify({ access_token: accessToken, refresh_token: refreshToken }), {
      expires: new Date(payload.exp * 1000),
      httpOnly: true,
    });

    logger.debug({ context: "session.ts, setSession", data: { user: payload } }, "Session set");
  } catch (error) {
    logger.error({ context: "session.ts, setSession", error: getErrorData(error) }, "Failed to set session");
    throw new Error("Failed to set session");
  }
};

export const getSession = async (): Promise<{
  accessToken: string;
  user: JWTPayload;
}> => {
  try {
    const session = cookies().get("session")?.value;

    if (!session) {
      logger.debug({ context: "session.ts, getSession", data: {} }, "No session found");
      throw new Error("No session found");
    }

    const parsedSession = JSON.parse(session);
    const payload = decodeJWT(parsedSession.access_token);

    if (!parsedSession.refresh_token || isExpired(parsedSession.refresh_token)) {
      logger.debug(
        {
          context: "session.ts, getSession",
          data: { refreshToken: parsedSession.refresh_token, accessToken: parsedSession.access_token },
        },
        "Session expired"
      );
      const res = NextResponse.next();
      res.cookies.delete("session");
      throw new Error("Session expired");
    }

    if (!parsedSession.access_token || isExpired(parsedSession.access_token)) {
      const res = NextResponse.next();
      try {
        logger.debug(
          {
            context: "session.ts, getSession",
            data: { refreshToken: parsedSession.refresh_token, accessToken: parsedSession.access_token },
          },
          "Refreshing session"
        );
        const response = await fetch(getApiUrl("/auth/refresh"), {
          method: "POST",
          headers: {
            Authorization: `Bearer ${parsedSession.refresh_token}`,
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
          throw new Error("Failed to refresh session");
        }

        const payload = decodeJWT(data.refresh_token);

        logger.debug(
          {
            context: "session.ts, getSession",
            data: { user: payload.id },
          },
          "Refreshed session"
        );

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
        logger.error(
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

    return {
      accessToken: parsedSession.access_token,
      user: payload,
    };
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
