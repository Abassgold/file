import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import { authResultType } from "@/types/api/types";
import { NextRequest, NextResponse } from "next/server";
import uploadImage from "@/lib/cloudinary/cloudinary";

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
      .findOne({ user: authResult.id })
      .select('status -_id');

    return NextResponse.json({
      kyc: kyc?.status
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
  const { idType, idImage, selfieImage } = await req.json();
  if (!idType || !idImage || !selfieImage) {
    return NextResponse.json({ ok: false, msg: 'Fill in the required spaces' })
  }
  try {
    const idUpload = await uploadImage(idImage)
    const selfieUpload = await uploadImage(selfieImage);
    await connectDB();

    const kyc = await kycModel.findOne({ user: authResult.id })
    if (kyc?.status === 'pending') {
      return NextResponse.json({ ok: false, msg: 'You have a pending kyc verification' })
    }
    if (kyc?.status === 'approved') {
      return NextResponse.json({ ok: false, msg: 'Your kyc already been approved' })
    }
    if (kyc?.status === 'rejected') {
      kyc.idType = idType;
      kyc.idImageUrl = idUpload;
      kyc.selfieImageUrl = selfieUpload;
      kyc.status = 'pending';
      await kyc.save();
      return NextResponse.json({ ok: false, msg: 'You have a pending kyc verification' })
    }
    const newKyc = new kycModel({
      user: authResult.id,
      idType: idType,
      idImageUrl: idUpload,
      selfieImageUrl: selfieUpload,
      status: 'pending',
    })
    await newKyc.save();
    return NextResponse.json({
      ok: true
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { ok: false, msg: 'Server error' },
      { status: 500 }
    );
  }
}

