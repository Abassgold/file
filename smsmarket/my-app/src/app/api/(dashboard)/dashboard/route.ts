import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import loanModel from "@/models/loan.model";
import userModel from "@/models/user.model";
import { type NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  const authHeader = req.headers.get("Authorization");
  const token = authHeader?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json(
      { ok: false, msg: 'Unauthorized' },
      { status: 401 }
    );
  }
  const authResult = await authMiddleware(token);
  if (!authResult) return NextResponse.json(
    { ok: false, msg: 'Unauthorized' },
    { status: 401 }
  );
  try {
    await connectDB();

    const user = await userModel
      .findById(authResult.id)
      .select('fullName email telephone role');

    if (!user) {
      return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
      );
    }

    const activeLoan = await loanModel
      .findOne({ user: authResult.id })
      .select('status amount');

    const kyc = await kycModel
      .findOne({ user: authResult.id })
      .select('status');

    return NextResponse.json({
      ok: true,
      data: {
        activeLoan: activeLoan || 'not-applied',
        kycStatus: kyc?.status || 'not-verified',
        user,
      },
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { ok: false, msg: 'Server error' },
      { status: 500 }
    );
  }
}

