import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const token = req.cookies.get("access_token")?.value;

    if (!token) {
        const response = NextResponse.json({ loggedIn: false });
        response.cookies.set("access_token", "", {
            path: "/",
            maxAge: 0,
        });
        return response;
    }

    try {
        const res = await fetch("http://localhost:3000/api/auth/verifyToken", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            // Backend returned error
            const response = NextResponse.json({ loggedIn: false });
            response.cookies.set("access_token", "", {
                path: "/",
                maxAge: 0,
            });
            return response;
        }

        const data = await res.json();

        if (!data.valid) {
            const response = NextResponse.json({ loggedIn: false });
            response.cookies.set("access_token", "", {
                path: "/",
                maxAge: 0,
            });
            return response;
        }

        // Token is valid
        return NextResponse.json({
            loggedIn: true,
            user: data.user,
        });

    } catch (err) {
        console.error("Token verification failed:", err);
        const response = NextResponse.json({ loggedIn: false });
        response.cookies.set("access_token", "", {
            path: "/",
            maxAge: 0,
        });
        return response;
    }
}