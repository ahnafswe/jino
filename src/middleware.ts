import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)", "/chat(.*)"]);

const isAuthRoute = createRouteMatcher(["/sign-in", "/sign-up"]);

export default clerkMiddleware(async (auth, req) => {
	// Protect dashboard routes
	if (isProtectedRoute(req)) {
		await auth.protect();
	}

	// Redirect authenticated users away from auth pages
	if (isAuthRoute(req)) {
		const { userId } = await auth();
		if (userId) {
			const dashboardUrl = new URL("/dashboard", req.url);
			return Response.redirect(dashboardUrl);
		}
	}
});

export const config = {
	matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
