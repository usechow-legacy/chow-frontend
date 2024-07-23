import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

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
    return payload;
  } catch (error) {
    return null;
  }
};

export const setSession = (accessToken: string, refreshToken: string) => {
  const payload = decodeJWT(refreshToken);

  if (!payload) {
    throw new Error("Invalid JWT token");
  }

  cookies().set(
    "session",
    JSON.stringify({ access_token: accessToken, refresh_token: refreshToken }),
    {
      expires: new Date(payload.exp * 1000),
      httpOnly: true,
    }
  );
};

export const getSession = async (): Promise<{
  accessToken: string;
} | null> => {
  const session = cookies().get("session")?.value;

  if (!session) {
    return null;
  }

  const parsedSession = JSON.parse(session);

  if (!parsedSession.refresh_token || isExpired(parsedSession.refresh_token)) {
    const res = NextResponse.next();
    res.cookies.delete("session");
    return null;
  }

  // TODO: refresh token
  if (!parsedSession.access_token || isExpired(parsedSession.access_token)) {
    const res = NextResponse.next();
    try {
      const response = await fetch("http://localhost:8080/v1/auth/refresh", {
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

      return { accessToken: data.access_token };
    } catch (error) {
      res.cookies.delete("session");
      return null;
    }
  }

  return {
    accessToken: parsedSession.access_token,
  };
};

export const isExpired = (token: string): boolean => {
  const payload = decodeJWT(token);
  if (!payload) {
    return true;
  }
  return payload.exp * 1000 < Date.now();
};
