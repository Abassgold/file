import authMiddleware from "@/middlewares/authMidleware";
import { authResultType } from "@/types/api/types";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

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
        const { data } = await axios.get(`https://api.smspool.net/country/retrieve_all`)
        return NextResponse.json(
            { ok: true, data },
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



