import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import loanModel from "@/models/loan.model";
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
        const approvedLoansCount = await loanModel.countDocuments({ status: 'approved' });
        const pendingLoansCount = await loanModel.countDocuments({ status: 'pending' });
        const pendingKycCount = await kycModel.countDocuments({ status: 'pending' });

        return NextResponse.json({
            ok: true,
            approvedLoansCount,
            pendingLoansCount,
            pendingKycCount
        });
    } catch (err) {
        console.log(err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}

