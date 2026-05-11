import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/prisma";

interface RouteParams {
	params: {
		id: string;
	};
}

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest, { params }: RouteParams) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma()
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

		// Verify chat belongs to user
		const chat = await prisma.chat.findUnique({
			where: {
				id,
				userId: user.id,
			},
		});

		if (!chat) {
			return NextResponse.json({ error: "Chat not found" }, { status: 404 });
		}

		const { role, content } = await request.json();

		if (!role || !content) {
			return NextResponse.json(
				{ error: "Role and content are required" },
				{ status: 400 },
			);
		}

		// Create message
		const message = await prisma.chatMessage.create({
			data: {
				chatId: id,
				role,
				content,
			},
		});

		// Update chat's updatedAt timestamp
		await prisma.chat.update({
			where: {
				id,
			},
			data: {
				updatedAt: new Date(),
			},
		});

		return NextResponse.json({ message });
	} catch (error) {
		console.error("Error creating message:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
