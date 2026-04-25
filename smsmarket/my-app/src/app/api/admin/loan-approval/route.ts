import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import loanModel from "@/models/loan.model";
// import userModel from "@/models/user.model";
import { type NextRequest, NextResponse } from "next/server";






export const GET = async (req: NextRequest) => {
    const token = req.cookies.get("authToken")?.value || ''
    const authResult = await authMiddleware(token);
    if (!authResult) return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
    );
    try {
        await connectDB();
        const pendingLoans = await loanModel
            .find({ status: 'pending' })
            .select('status amount duration purpose updatedAt _id')
            .populate('user', 'fullName email');
        return NextResponse.json({ ok: true, pendingLoans }, { status: 200 })
    } catch (err) {
        console.log(err)
        return NextResponse.json({ ok: true, msg: 'Server error' }, { status: 500 })
    }
}

export const POST = async (req: NextRequest) => {
    const token = req.cookies.get("authToken")?.value || ''
    const authResult = await authMiddleware(token);
    if (!authResult) return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
    );
    const { id, status } = await req.json()
    if (!id || !status) {
        return NextResponse.json({ ok: false, msg: 'Fill in the empty spaces' }, { status: 400 });
    }
    try {
        await connectDB();
        const loan = await loanModel.findById(id);
        if (!loan) {
            return NextResponse.json({ ok: false, msg: 'No active loan' }, { status: 404 });
        }
        loan.status = status;
        await loan.save();
        return NextResponse.json({ ok: true }, { status: 200 })
    } catch (err) {
        console.log(err)
        return NextResponse.json({ ok: true, msg: 'Server error' }, { status: 500 })
    }
}