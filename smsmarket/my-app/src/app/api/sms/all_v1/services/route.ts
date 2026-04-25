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
        const { data } = await axios.get(`https://api.smspool.net/service/retrieve_all`)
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
    const { countryID, serviceID, serviceName } = await req.json()
    if (!countryID || !serviceID || !serviceName) return NextResponse.json(
        { ok: false },
        { status: 400 }
    );
    try {

        const requestData = {
            key: process.env.SMS_POOl_API_KEY,
            country: countryID,
            service: serviceID
        };
        const { data } = await axios.post(`${process.env.SMS_POOL_URL}/request/price`,
            requestData,
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        )
        const response = await axios.post(`https://api.smspool.net/request/success_rate?service=${serviceID}`,
        )

        const stock = response.data.find((item: any) => item.country_id === countryID)
        const serviceDetails = {
            cost: (parseFloat(data.high_price) * 1500) + 1500,
            countryID,
            stock: stock.stock,
            serviceName,
            serviceID
        }
        console.log(serviceDetails)

        return NextResponse.json(
            { ok: true, serviceDetails },
            { status: 200 }
        );
    } catch (err) {
        console.log('the error is: ', err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}

