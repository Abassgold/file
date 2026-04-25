import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import { authResultType } from "@/types/api/types";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { ServicePrice } from "@/lib/AllCountry_v1/getPrice";
import userModel from "@/models/user.model";
import { ok } from "assert";
import activationModel from "@/models/activation.model";
import { rentNumber } from "@/lib/AllCountry_v1/rentNumber";
import mongoose from "mongoose";
interface selectedNumber {
    cost: number,
    countryID: number,
    stock: number,
    serviceName: string,
    serviceID: number
}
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
    const { activationId } = await req.json();

    if (!activationId) {
        return NextResponse.json({ ok: false, msg: "Missing required fields." });
    }
    try {
        await connectDB();

        const activation = await activationModel.findOne({
            user: authResult.id as any,
            activationId,
        });


        if (!activation) {
            return NextResponse.json({
                ok: false,
                msg: 'Activation not found',
            });
        }

        const { status, code, number } = activation;

        if (status === 'pending') {
            return NextResponse.json({
                ok: true,
                status: 'pending',
                msg: 'Activation is still pending. Please wait a moment.',
            });
        }

        if (status === 'cancelled') {
            return NextResponse.json({
                ok: false,
                status: 'cancelled',
                msg: 'Activation has been cancelled.',
            });
        }

        return NextResponse.json({
            ok: true,
            status,
            code,
            number,
        });
    } catch (err) {
        console.log(err);
        return NextResponse.json({
            ok: false,
            msg: 'Something went wrong',
        }, { status: 500 });
    }
}




export const POST = async (req: NextRequest) => {
    const { orderid, sms } = await req.json();
    try {
        const activationId = orderid;
        const code = sms;
        await connectDB();
        const activation = await activationModel.findOne({ activationId });
        if (!activation) {
            return NextResponse.json({ ok: false, msg: 'Activation not found.' }, { status: 404 });
        }

        const user = await userModel.findById(activation.user);
        if (!user) return NextResponse.json(
            { ok: false, msg: "User not found." },
            { status: 401 }
        );
        activation.code = code;
        activation.status = 'completed';
        await activation.save();
        return NextResponse.json({ ok: true, msg: 'Activation completed successfully.' }, { status: 200 });
        
    } catch (error: any) {
        console.error("SMS Purchase Error:", error?.response?.data || error.message);

        return NextResponse.json(
            { ok: false, msg: 'Internal server error' },
            { status: 500 }
        );
    }
};





