import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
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

        const user = await userModel
            .findById(authResult.id)
            .select('fullName');

        if (!user) {
            return NextResponse.json(
                { ok: false, msg: 'Unauthorized' },
                { status: 401 }
            );
        }
        return NextResponse.json({
            ok: true,
            user: user.fullName
        });
    } catch (err) {
        console.log(err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}

