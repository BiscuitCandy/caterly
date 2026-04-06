import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const body = await req.json();

    const res = await fetch("http://localhost:3000/api/auth/loginUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        credentials: "include",
    });

    const data = await res.json();

    if (data.status) {
        const response = NextResponse.json({ status: true, data });

        response.cookies.set({
            name: "access_token",
            value: data.access_token, // must exist
            httpOnly: false,           // true in production
            sameSite: "lax",           // works for localhost
            path: "/",
            maxAge: 60 * 60 * 24,      // 1 day
            secure: false,             // true for HTTPS
        });

        return response;
    }

    return NextResponse.json({ status: false, message: data.message });
}