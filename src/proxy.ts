import { NextRequest, NextResponse } from "next/server";

const publicRoutes: string[] = [
  "/auth/cover/login",
  "/auth/cover/register",
  "/auth/cover/forgot-password",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const authToken = request.cookies.get("auth_token")?.value;

  // if (!isPublicRoute && !authToken) {
  //   const loginUrl = new URL("/auth/cover/login/", request.url);
  //   loginUrl.searchParams.set("redirect_url", request.url);

  //   return NextResponse.redirect(loginUrl);
  // }

  // if (pathname === "/auth/cover/login" && authToken) {
  //   return NextResponse.redirect(new URL("/dashboard/eCommerce/", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|svg|ico|woff2?)).*)",
    "/(api|trpc)(.*)",
  ],
};
