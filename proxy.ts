import { NextRequest, NextResponse } from "next/server";
import { project } from "@/config/project";

export function proxy(req: NextRequest) {
	const isProtected = project.protectedRoutes.some((route) =>
		req.nextUrl.pathname.startsWith(route),
	);
	if (!isProtected) return NextResponse.next();

	// Stateless check: verify the session cookie exists before spending a DB
	// round-trip on the Edge. Full session validation happens in AuthGuard
	// (a Server Component), which redirects to /login for invalid/expired tokens.
	const sessionCookie = req.cookies.get("better-auth.session_token")?.value;
	if (!sessionCookie) {
		return NextResponse.redirect(new URL("/login", req.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};
