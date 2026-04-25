import connectDB from "@/lib/database/db";
import authMiddleware from "@/middlewares/authMidleware";
import { authResultType } from "@/types/api/types";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import userModel from "@/models/user.model";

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
        const { data } = await axios.get(`${process.env.DAISY_API_KEY}=getPrices`)
        const servicesArray = Object.values(data['187']);
        const gain = 10000;

        const services = servicesArray.map((service: any) => ({
            ...service,
            cost: (parseFloat(service.cost) + gain).toFixed(0) // Add gain and keep 2 decimals
        }));

        return NextResponse.json(
            { ok: true, servicesArray },
            { status: 200 }
        );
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
    const { provider, name, country } = await req.json();
    try {
        await connectDB();
        const user = await userModel.findById(authResult.id)
        if (!user) return NextResponse.json(
        { ok: false, msg: 'Unauthorized' },
        { status: 401 }
    );

        let cost;
  const balB4 = user.walletBalance;

  const debitUser = async (cost) => {
    user.walletBalance -= cost;
    await user.save();
  }


    } catch (err) {
        console.log(err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}

