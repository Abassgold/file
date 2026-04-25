import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import { authResultType } from "@/types/api/types";
import { NextRequest, NextResponse } from "next/server";

type autYpe = boolean | authResultType;
export const GET = async (req: NextRequest) => {
    const token = req.cookies.get('authToken')?.value;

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

        const kyc = await kycModel
            .find({ status: 'pending' })
            .select('user idType idImageUrl selfieImageUrl updatedAt -_id').populate('user', ' fullName email telephone ');
        console.log(kyc)
        return NextResponse.json({
            kyc
        });
    } catch (err) {
        console.log(err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}


export const POST = async (req: NextRequest) => {
  const token = req.cookies.get('authToken')?.value;

  if (!token) {
    return NextResponse.json({ ok: false, msg: 'Unauthorized' }, { status: 401 });
  }

  const authResult = await authMiddleware(token);
  if (!authResult) {
    return NextResponse.json({ ok: false, msg: 'Unauthorized' }, { status: 401 });
  }

  const { id, status } = await req.json();

  if (!id || !status) {
    return NextResponse.json({ ok: false, msg: 'Fill in the required fields' }, { status: 400 });
  }

  try {
    await connectDB();
    const kyc = await kycModel.findOne({ user: id });

    if (!kyc) {
      return NextResponse.json({ ok: false, msg: 'KYC not found' }, { status: 404 });
    }

    kyc.status = status;
    await kyc.save();

    return NextResponse.json({ ok: true, msg: 'KYC status updated successfully' }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, msg: 'Server error' }, { status: 500 });
  }
};


