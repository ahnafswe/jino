"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ChatPage() {
	const router = useRouter();

	useEffect(() => {
		// Create a new chat when accessing /chat directly
		const createNewChat = async () => {
			try {
				const response = await fetch("/api/chats", {
					method: "POST",
				});

				if (response.ok) {
					const data = await response.json();
					router.replace(`/chat/${data.chat.id}`);
				} else {
					console.error("Failed to create chat");
				}
			} catch (error) {
				console.error("Error creating chat:", error);
			}
		};

		createNewChat();
	}, [router]);

	return (
		<div className="flex items-center justify-center h-full">
			<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
		</div>
	);
}
