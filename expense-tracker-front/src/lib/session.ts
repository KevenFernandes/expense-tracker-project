"use server";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const secretKey = process.env.SECRET_KEY;
const encodeKey = new TextEncoder().encode(secretKey);

export async function decrypt(token: string | undefined) {
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, encodeKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (e: unknown) {
    console.error("Token verification error", e);
    return null;
  }
}

export async function verifySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const session = await decrypt(token);
  if (!session?.sub) {
    redirect("/login");
  }

  return { isAuth: true, userId: session.sub };
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    redirect("/login");
  }

  return token;
}

export async function deleteSession() {
  const cookiesStore = await cookies();
  cookiesStore.delete("auth_token");
}
