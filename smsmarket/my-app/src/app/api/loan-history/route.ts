import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import loanModel from "@/models/loan.model";
import { type NextRequest, NextResponse } from "next/server";


export const GET = async (req: NextRequest) => {
    const authHeader = req.headers.get("Authorization");
  const token = authHeader?.replace("Bearer ", "");

    const authResult = await authMiddleware(token);
    if (!authResult) return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
    );
    try {
        await connectDB();
        const loan = await loanModel.find({ user: authResult.id }).select('-_id -createdAt -_v')
        return NextResponse.json({ ok: true, activeLoan: loan });
    } catch (err) {
        console.log(err)
        return NextResponse.json({ ok: true, msg: 'Server error' }, { status: 500 })
    }
}