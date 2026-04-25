import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { SignJWT } from "jose";
import connectDB from "@/lib/database/db";
import userModel from "@/models/user.model";

interface logininput {
  email: string;
  password: string;
}

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();

  try {
    const { email, password }: logininput = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { ok: false, msg: "Email or password is required" },
        { status: 200 }
      );
    }

    await connectDB();
    const user = await userModel.findOne({ email });
    console.log('user', user)

    if (!user)
      return NextResponse.json({ ok: false, msg: "Invalid credentials" }, { status: 200 });

    const isMatch = await user.comparePassword(password);
    console.log('is match', isMatch)
    if (!isMatch)
      return NextResponse.json({ ok: false, msg: "Invalid credentials" }, { status: 200 });

    const tokenPayload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
    const token = await new SignJWT(tokenPayload)
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1d")
      .sign(secret);

    cookieStore.set({
      name: "authToken",
      value: token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json(
      {
        ok: true,
        msg: "Login successful",
        user: {
          id: user._id,
          updatedAt: user.updatedAt,
          name: user.fullName,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false, msg: "Server error" }, { status: 200 });
  }
}
