import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const POST = async () => {
    const cookieStore = await cookies()
    cookieStore.delete('authToken')
    return NextResponse.json({ ok: true }, { status: 200 });
}