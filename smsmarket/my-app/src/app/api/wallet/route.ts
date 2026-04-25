import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import loanModel from "@/models/loan.model";
import userModel from "@/models/user.model";
import { authResultType } from "@/types/api/types";
import { type NextRequest, NextResponse } from "next/server";

type autYpe = boolean | authResultType;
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

    const activeLoan = await loanModel
      .find({ user: authResult.id as any}).select('amount status updatedAt');

    return NextResponse.json({
      ok: true,
      activeLoan
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { ok: false, msg: 'Server error' },
      { status: 500 }
    );
  }
}

