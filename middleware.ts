import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.get("lang")) {
    return response;
  }

  const country = request.headers.get("x-vercel-ip-country");
  response.cookies.set("lang", country === "KR" ? "ko" : "en", {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  return response;
}

export const config = {
  matcher: "/((?!_next|api|favicon.ico).*)",
};
