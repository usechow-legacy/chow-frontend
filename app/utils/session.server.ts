import { isEqual } from "lodash";

type LoginType = {
  email: string;
  password: string;
};

type User = {
  id: number;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
  token: string;
};

export const login = async ({
  email,
  password,
}: LoginType): Promise<User | null> => {
  const res = await fetch("http://api.usechow.com/v1/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (isEqual(res.status, 401)) {
    return null;
  }

  const user = await res.json();
  return user;
};
