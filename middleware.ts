import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

const ROLE_ONLY_PREFIXES: Record<string, string[]> = {
  "/dashboard/admin": ["ADMIN"],
  "/dashboard/teacher": ["TEACHER", "ADMIN"],
  "/dashboard/family": ["PARENT", "ADMIN"],
};

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isProtected = pathname.startsWith("/dashboard");
  if (!isProtected) return NextResponse.next();

  if (!req.auth) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = req.auth.user?.role ?? "STUDENT";
  const restrictedPrefix = Object.keys(ROLE_ONLY_PREFIXES).find((prefix) =>
    pathname.startsWith(prefix)
  );

  if (restrictedPrefix && !ROLE_ONLY_PREFIXES[restrictedPrefix].includes(role)) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
