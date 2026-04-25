import { JWTPayload, jwtVerify } from "jose";
import { authResultType } from "@/types/api/types";

type AuthPayload = JWTPayload & authResultType;

async function authMiddleware(token: string | undefined): Promise<AuthPayload | false> {
  if (!token) return false;

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
    const { payload } = await jwtVerify(token, secret) as { payload: AuthPayload };

    if (!payload.id || !payload.email || !payload.role) {
      return false;
    }
    return payload;
  } catch (err) {
    console.error("Token status error:", err);
    return false;
  }
}

export default authMiddleware;
