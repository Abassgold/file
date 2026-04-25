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
    try {

    } catch (err) {
        console.log(err);
        return NextResponse.json(
            { ok: false, msg: 'Server error' },
            { status: 500 }
        );
    }
}




export const POST = async (req: NextRequest) => {
    try {
        const token = req.cookies.get("authToken")?.value;
        if (!token) {
            return NextResponse.json(
                { ok: false, msg: "Unauthorized" },
                { status: 401 }
            );
        }

        const authResult = await authMiddleware(token);
        if (!authResult) {
            return NextResponse.json(
                { ok: false, msg: "Unauthorized" },
                { status: 401 }
            );
        }

        const { countryID, serviceID }: selectedNumber = await req.json();
        if (!countryID || !serviceID)
            return NextResponse.json({ ok: false, msg: "Missing required fields." }, { status: 200 });
        await connectDB();
        const user = await userModel.findById(authResult.id);
        if (!user) return NextResponse.json(
            { ok: false, msg: "User not found." },
            { status: 401 }
        );
        const balB4 = user.walletBalance;

        const debitUser = async (cost: number) => {
            user.walletBalance -= cost;
            await user.save();
        }
        const serviceCost = await ServicePrice(countryID, serviceID);
        if (balB4 < serviceCost) {
            return NextResponse.json({ ok: false, msg: "Insufficient balance." });
        }
        console.log('The service cost is', serviceCost)
        const requestData = {
            key: process.env.SMS_POOl_API_KEY!,
            country: countryID,
            service: serviceID,
            pricing_option: 1,
        };

        const data = await rentNumber(countryID, serviceID)

        if (data.success === 1 && data.order_id) {
            await debitUser(serviceCost);
            const activation = new activationModel({
                user,
                cost: serviceCost,
                activationId: data.order_id,
                number: data.phonenumber,
                status: 'pending',
                name: data.service,
                country: data.country,
                balB4,
                balAF: balB4 - serviceCost
            });

            await activation.save();

            const dataResponse = {
                number: data.phonenumber,
                activationId: data.order_id,
                cost: serviceCost,
                name: data.service,
                country: data.country
            };
            console.log(data);

            return NextResponse.json(
                { ok: true, msg: 'Virtual number rented successfully.', dataResponse },
                { status: 200 }
            );
        }

        return NextResponse.json({
            ok: false,
            msg: 'No number available for this service right now, please try again later.'
        });


    } catch (error: any) {
        console.error("SMS Purchase Error:", error?.response?.data || error.message);

        return NextResponse.json(
            { ok: false, msg: "Unable to rent a number right now. Please try again later." },
        );
    }
};





