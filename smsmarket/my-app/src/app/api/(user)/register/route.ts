import connectDB from "@/lib/database/db";
import userModel from "@/models/user.model";
import { type NextRequest, NextResponse } from "next/server";
interface registrationInput {
    fullName: string;
    email: string;
    password: string;
    telephone: string;
}
export async function POST(req: NextRequest) {
    const { fullName, email, password, telephone }: registrationInput = await req.json();
    if (!fullName || !email || !password || !telephone) {
        return NextResponse.json({ ok: false, msg: "Fill in the empty spaces" })
    }
    try {
        await connectDB()
        const existingUser = await userModel.findOne({
            $or: [{ email }, { telephone }]
        });

        if (existingUser) return NextResponse.json({
            ok: false,
            msg: 'User already exists'
        }, { status: 200 })
        const newUser = new userModel({ fullName, email, password, telephone });
        await newUser.save();
        return NextResponse.json({
            ok: true,
            msg: 'User registered successfully'
        }, { status: 201 })
    } catch (error) {
        console.error("Signup Error:", error);
        return NextResponse.json({
            ok: false,
            msg: 'Internal server error'
        }, { status: 500 })

    }
}