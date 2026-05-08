import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";

export interface UserData {
	id: string;
	clerkId: string;
	email: string;
	firstName: string | null;
	lastName: string | null;
	createdAt: string;
	updatedAt: string;
}

// Client-side hook to get current user data
export function useCurrentUser() {
	const { userId, isLoaded } = useAuth();

	return useQuery({
		queryKey: ["currentUser", userId],
		queryFn: async (): Promise<UserData | null> => {
			if (!userId) return null;

			const response = await fetch("/api/auth/user");
			if (!response.ok) return null;

			const data = await response.json();
			return data.user;
		},
		enabled: isLoaded && !!userId,
		staleTime: 5 * 60 * 1000, // 5 minutes
	});
}

// Sign out function that clears both Clerk session and our cookie
export async function signOut() {
	try {
		// Clear our cookie
		await fetch("/api/auth/sign-out", { method: "POST" });

		// Clerk will handle the session clearing automatically
		// due to the UserButton component
	} catch (error) {
		console.error("Error during sign out:", error);
	}
}
