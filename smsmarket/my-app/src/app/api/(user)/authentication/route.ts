import authMiddleware from "@/middlewares/authMidleware";
import { NextResponse, type NextRequest } from "next/server";
import userModel from "@/models/user.model";
import connectDB from "@/lib/database/db";

export async function GET(req: NextRequest) {
  const token = req.cookies.get('authToken')?.value || ''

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
    await connectDB()
    const user = await userModel.findOne({ _id: authResult.id })
    if (!user)
      return NextResponse.json({
        success: false,
        msg: 'User not found',
      }, { status: 401 })
    
    return NextResponse.json({
      success: true,
      user : {
      id: user._id,
      name: user.fullName,
      role: user.role,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }
    }, { status: 200 })
  } catch (error) {
    console.log(error);
  }

}