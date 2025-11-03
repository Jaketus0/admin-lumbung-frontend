import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const token =
        request.cookies.get("token")?.value ||
        request.headers.get("authorization")?.split(" ")[1];

    if (request.nextUrl.pathname.startsWith("/dashboard/admin")) {
        if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
        }

        const user = request.cookies.get("user")?.value;
        if (user) {
        const userData = JSON.parse(user);
        if (!userData.is_admin) {
            return NextResponse.redirect(new URL("/", request.url));
        }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/admin/:path*"],
};
