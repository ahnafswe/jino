import { streamText } from "ai";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/prisma";
import { getGeminiModel } from "@/lib/gemini";

interface RouteParams {
	params: Promise<{
		id: string;
	}>;
}

export async function POST(request: Request, { params }: RouteParams) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return new Response("Unauthorized", { status: 401 });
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
			return new Response("User not found", { status: 404 });
		}

		// Verify chat belongs to user
		const chat = await prisma.chat.findUnique({
			where: {
				id,
				userId: user.id,
			},
		});

		if (!chat) {
			return new Response("Chat not found", { status: 404 });
		}

		const { messages } = await request.json();

		// Store user message
		const userMessage = messages[messages.length - 1];
		if (userMessage.role === "user") {
			await prisma.chatMessage.create({
				data: {
					chatId: id,
					role: "user",
					content: userMessage.content,
				},
			});
		}

		// Use AI SDK for streaming response
		const model = getGeminiModel();
		const result = await streamText({
			model,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			messages: messages.map((msg: any) => ({
				role: msg.role,
				content: msg.content,
			})),
			async onFinish({ text }) {
				// Store AI response in database
				await prisma.chatMessage.create({
					data: {
						chatId: id,
						role: "assistant",
						content: text,
					},
				});

				// Update chat timestamp
				await prisma.chat.update({
					where: {
						id,
					},
					data: {
						updatedAt: new Date(),
					},
				});
			},
		});

		return result.toTextStreamResponse();
	} catch (error) {
		console.error("Error in chat API:", error);
		return new Response("Internal server error", { status: 500 });
	}
}
