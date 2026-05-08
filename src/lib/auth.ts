import { cookies } from "next/headers";

export interface UserData {
	id: string;
	clerkId: string;
	email: string;
	firstName: string | null;
	lastName: string | null;
	createdAt: Date;
	updatedAt: Date;
}

// Cookie names
export const USER_SESSION_COOKIE = "jino_user_session";

// Set user session cookie
export async function setUserSessionCookie(userId: string) {
	const cookieStore = await cookies();
	const sessionData = {
		userId,
		createdAt: Date.now(),
	};

	// Set cookie with user session data (expires in 30 days)
	cookieStore.set(USER_SESSION_COOKIE, JSON.stringify(sessionData), {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: 60 * 60 * 24 * 30, // 30 days
	});
}

// Get user data from cookie
export async function getUserFromCookie(): Promise<UserData | null> {
	const cookieStore = await cookies();
	const sessionCookie = cookieStore.get(USER_SESSION_COOKIE);

	if (!sessionCookie) {
		return null;
	}

	try {
		const sessionData = JSON.parse(sessionCookie.value);
		const { userId } = sessionData;

		// For now, return basic user data structure
		// TODO: Replace with actual database query when Prisma is configured
		return {
			id: userId,
			clerkId: userId,
			email: "", // Will be filled by Clerk
			firstName: null,
			lastName: null,
			createdAt: new Date(),
			updatedAt: new Date(),
		};
	} catch (error) {
		console.error("Error parsing user session cookie:", error);
		return null;
	}
}

// Clear user session cookie
export async function clearUserSessionCookie() {
	const cookieStore = await cookies();
	cookieStore.delete(USER_SESSION_COOKIE);
}

// Get current user data (server-side)
export async function getCurrentUser(): Promise<UserData | null> {
	try {
		const user = await getUserFromCookie();
		return user;
	} catch (error) {
		console.error("Error getting current user:", error);
		return null;
	}
}

// Create user in database (when webhook is working)
export async function createUserInDatabase(clerkId: string) {
	try {
		// TODO: Re-enable when Prisma client is properly configured
		console.log(`User ${clerkId} would be created in database`);
	} catch (error) {
		console.error("Error creating user in database:", error);
	}
}
