import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const secretValue = process.env.JWT_SECRET;

if (!secretValue) {
  throw new Error("JWT_SECRET is missing in .env.local");
}

const secret = new TextEncoder().encode(secretValue);

export interface AuthPayload extends JWTPayload {
  userId: number;
  mobile: string;
}

export async function createAuthToken(data: {
  userId: number;
  mobile: string;
}) {
  return new SignJWT({
    userId: data.userId,
    mobile: data.mobile,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyAuthToken(
  token: string
): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);

    if (
      typeof payload.userId !== "number" ||
      typeof payload.mobile !== "string"
    ) {
      return null;
    }

    return payload as AuthPayload;
  } catch {
    return null;
  }
}