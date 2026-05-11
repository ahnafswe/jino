import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/prisma";

interface RouteParams {
	params: {
		id: string;
	};
}

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: RouteParams) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma();
		const { id } = await params;

		// Get user from database
		const user = await prisma.user.findUnique({
			where: {
				clerkId: userId,
			},
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Get chat with messages
		const chat = await prisma.chat.findUnique({
			where: {
				id,
				userId: user.id, // Ensure user owns the chat
			},
			include: {
				messages: {
					orderBy: {
						createdAt: "asc",
					},
				},
			},
		});

		if (!chat) {
			return NextResponse.json({ error: "Chat not found" }, { status: 404 });
		}

		// Format messages for frontend
		const messages = chat.messages.map(
			(message: {
				id: string;
				createdAt: Date;
				chatId: string;
				role: string;
				content: string;
			}) => ({
				id: message.id,
				role: message.role,
				content: message.content,
				timestamp: message.createdAt,
			}),
		);

		return NextResponse.json({
			chat: {
				id: chat.id,
				title: chat.title,
				createdAt: chat.createdAt,
				updatedAt: chat.updatedAt,
			},
			messages,
		});
	} catch (error) {
		console.error("Error fetching chat:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PATCH(request: Request, { params }: RouteParams) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma();
		const { id } = await params;
		const { title } = await request.json();

		if (!title || typeof title !== "string" || title.trim().length === 0) {
			return NextResponse.json({ error: "Title is required" }, { status: 400 });
		}

		// Get user from database
		const user = await prisma.user.findUnique({
			where: {
				clerkId: userId,
			},
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Update chat title
		const chat = await prisma.chat.update({
			where: {
				id,
				userId: user.id, // Ensure user owns the chat
			},
			data: {
				title: title.trim(),
				updatedAt: new Date(),
			},
		});

		return NextResponse.json({ chat });
	} catch (error) {
		console.error("Error updating chat:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function DELETE(request: Request, { params }: RouteParams) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma();
		const { id } = await params;

		// Get user from database
		const user = await prisma.user.findUnique({
			where: {
				clerkId: userId,
			},
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Delete chat (cascade will delete messages)
		await prisma.chat.delete({
			where: {
				id,
				userId: user.id, // Ensure user owns the chat
			},
		});

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Error deleting chat:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
