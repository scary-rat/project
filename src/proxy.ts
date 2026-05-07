// this proxy is basically middleware file

import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// basic middle ware logic
// 1. request ayehi
// 2. path nikalega ki knose path pe ho
// 3. abhi ye wala path public may rakhna hai ya nahi wo dekhenge, jse ki /login /signup /register ye sab ko ham public rakhenge
// baki k sab jse home page wagera except above all waleko ham private rakhenge, matlab agar token hai toh hi dikhana hai ye pages

// This function can be marked `async` if using `await` inside

// ye proxy middle ware hai
// ye middleware (proxy) k andar parameter may request hota hai
// ye middleware har request pe chalta hai
export async function proxy(request: NextRequest) {
    console.log("Ye har request pe chalta hai. Bolo middleware chal gyaaa!");

    // ye jo request.nextUrl hai ispay current path reheta hai

    const { pathname } = request.nextUrl;
    const publicRoutes = ["/login", "/register", "/api/auth", "/favicon.ico", "_next"];

    // ab agar ye publicRoutes wale path may hai ham toh ham request access de denge without any token
    // array.some ye karta hai ki array may se koi bhi ek satisfy ho gya toh true return kar dega
    if (publicRoutes.some((path) => pathname.startsWith(path))) {
        console.log("Public page, returning");
        return NextResponse.next();
    }
    // ham token get karenge, agar token nahi hai toh login per redirect kar denge
    // agar token hai toh ham access de denge protected route ka
    // ye token hamay getToken next function se mil jata hai ispay reuest aut secret hota hai jo hamne jwt pe secret rakha tha na wohi wala
    const token = await getToken({ req: request, secret: process.env.NEXT_AUTH_SECRET });
    if (!token) {
        // agar token nahi hai toh pehele user konse page pe jane ka try kar rha tha woh save karlo kyu ki baad may login k baad ushi
        // page pe redirect kar denge

        const loginUrl = new URL("/login", request.url);

        console.log("LOGIN URL");
        console.log(loginUrl);
        // woh kon se page se access kiya tha woh idhar search params me set kar denge
        // fir jab login ho jayega toh callbackUrl call hog aur usi page pe redirect ho jayega
        loginUrl.searchParams.set("callbackUrl", request.url);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

// this is default config, it will exclude node modules, favicons and stuff but itll match for everything else that we created
export const config = {
    matcher: "/((?!api|_next/static|_next/image|favicon.ico|node_modules).*)",
};
