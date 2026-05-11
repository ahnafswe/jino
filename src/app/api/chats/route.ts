import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const prisma = getPrisma();
		const { title } = await request.json();

		// Get or create user in database
		let user = await prisma.user.findUnique({
			where: {
				clerkId: userId,
			},
		});

		if (!user) {
			user = await prisma.user.create({
				data: {
					clerkId: userId,
					email: "placeholder@example.com", // Will be updated via webhook
				},
			});
		}

		// Create new chat
		const chat = await prisma.chat.create({
			data: {
				title: title || `New Chat ${new Date().toLocaleDateString()}`,
				userId: user.id,
			},
		});

		return NextResponse.json({ chat });
	} catch (error) {
		console.error("Error creating chat:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
