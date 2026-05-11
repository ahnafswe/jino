import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma();

		// Get user from database
		const user = await prisma.user.findUnique({
			where: {
				clerkId: userId,
			},
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Get all chats for the user
		const chats = await prisma.chat.findMany({
			where: {
				userId: user.id,
			},
			orderBy: {
				updatedAt: "desc",
			},
			include: {
				messages: {
					orderBy: {
						createdAt: "desc",
					},
					take: 1, // Get the latest message for preview
				},
			},
		});

		// Format chats for the frontend
		const formattedChats = chats.map(
			(chat: {
				userId: string;
				id: string;
				title: string;
				createdAt: Date;
				updatedAt: Date;
				messages: {
					id: string;
					createdAt: Date;
					chatId: string;
					role: string;
					content: string;
				}[];
			}) => ({
				id: chat.id,
				title: chat.title,
				lastMessage: chat.messages[0]?.content || "",
				timestamp: chat.updatedAt.toISOString(),
			}),
		);

		return NextResponse.json({ chats: formattedChats });
	} catch (error) {
		console.error("Error fetching chats:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
