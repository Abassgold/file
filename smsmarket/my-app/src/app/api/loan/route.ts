import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import kycModel from "@/models/kyc.model";
import loanModel from "@/models/loan.model";
import userModel from "@/models/user.model";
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
        const user = await userModel.findById(authResult.id)
        if (!user) return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
    );

        const kyc = await kycModel.findOne({user: user.id}).select('status');
        if(kyc && kyc.status !== 'approved'){
            return NextResponse.json({ ok: false, kycStatus: kyc.status })
        }
        const loan = await loanModel.findOne({ user: authResult.id }).select('status')
            return NextResponse.json({ ok: true, activeLoan: loan?.status || 'not-applied', });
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
    const { amount, purpose, duration } = await req.json()
    if (!amount || !purpose || !duration) {
        return NextResponse.json({ ok: false, msg: 'Fill in the empty spaces' });
    }
    try {
        await connectDB();
        const user = await userModel.findById(authResult.id)
        if (!user) return NextResponse.redirect(new URL('/login', req.url));
         const kyc = await kycModel.findOne({user: user.id}).select('status');
        if(kyc && kyc.status !== 'approved'){
            return NextResponse.json({ ok: false, msg: 'You must complete KYC verification before applying for a loan' })
        }

        const loan = await loanModel.findOne({ user: authResult.id })
        if (loan && loan.status === 'pending') {
            return NextResponse.json({ ok: false, msg: 'You already have a pending loan' });
        }
        if (loan && loan.status === 'approved') {
            return NextResponse.json({ ok: false, msg: 'You already have an active loan' });
        }
        const newLoan = new loanModel({
            user: authResult.id,
            amount: parseFloat(amount),
            purpose,
            duration : parseFloat(duration),
            status: 'pending'
        })
        await newLoan.save();
        return NextResponse.json({ ok: true, msg: 'Application successful' })
    } catch (err) {
        console.log(err)
        return NextResponse.json({ ok: true, msg: 'Application Error' }, { status: 500 })
    }
}