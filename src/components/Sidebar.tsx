"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

interface Chat {
	id: string;
	title: string;
	lastMessage: string;
	timestamp: string;
}

export function Sidebar() {
	const router = useRouter();
	const pathname = usePathname();
	const queryClient = useQueryClient();
	const [isCreating, setIsCreating] = useState(false);
	const [editingChatId, setEditingChatId] = useState<string | null>(null);
	const [editingTitle, setEditingTitle] = useState("");
	const [showNameDialog, setShowNameDialog] = useState(false);
	const [chatName, setChatName] = useState("");

	const { data: chatsData, refetch } = useQuery({
		queryKey: ["chats"],
		queryFn: async () => {
			const response = await fetch("/api/chats/list");
			if (!response.ok) throw new Error("Failed to fetch chats");
			return response.json();
		},
	});

	const chats: Chat[] = chatsData?.chats || [];

	const showCreateDialog = () => {
		setChatName("");
		setShowNameDialog(true);
	};

	const createNewChat = async () => {
		if (isCreating || !chatName.trim()) return;

		setIsCreating(true);
		setShowNameDialog(false);

		try {
			const response = await fetch("/api/chats", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ title: chatName.trim() }),
			});

			if (!response.ok) {
				throw new Error("Failed to create chat");
			}

			const data = await response.json();

			// Refetch chats to update the sidebar
			await refetch();

			// Redirect to the new chat
			router.push(`/chat/${data.chat.id}`);
		} catch (error) {
			console.error("Error creating chat:", error);
		} finally {
			setIsCreating(false);
		}
	};

	const startEditing = (chatId: string, currentTitle: string) => {
		setEditingChatId(chatId);
		setEditingTitle(currentTitle);
	};

	const cancelEditing = () => {
		setEditingChatId(null);
		setEditingTitle("");
	};

	const saveChatTitle = async (chatId: string) => {
		if (!editingTitle.trim()) return;

		try {
			const response = await fetch(`/api/chats/${chatId}`, {
				method: "PATCH",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ title: editingTitle.trim() }),
			});

			if (!response.ok) {
				throw new Error("Failed to update chat title");
			}

			// Refetch chats to update the sidebar
			await refetch();
			setEditingChatId(null);
			setEditingTitle("");
		} catch (error) {
			console.error("Error updating chat title:", error);
		}
	};

	const deleteChat = async (chatId: string) => {
		if (
			!confirm("Are you sure you want to delete this chat? This action cannot be undone.")
		) {
			return;
		}

		try {
			const response = await fetch(`/api/chats/${chatId}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				throw new Error("Failed to delete chat");
			}

			// Refetch chats to update the sidebar
			await refetch();

			// If we're currently on the deleted chat, redirect to dashboard
			if (pathname === `/chat/${chatId}`) {
				router.push("/dashboard");
			}
		} catch (error) {
			console.error("Error deleting chat:", error);
		}
	};

	const handleKeyPress = (e: React.KeyboardEvent, chatId: string) => {
		if (e.key === "Enter") {
			saveChatTitle(chatId);
		} else if (e.key === "Escape") {
			cancelEditing();
		}
	};

	const formatTimestamp = (timestamp: string) => {
		const date = new Date(timestamp);
		const now = new Date();
		const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

		if (diffInHours < 1) {
			return "Just now";
		} else if (diffInHours < 24) {
			return `${Math.floor(diffInHours)}h ago`;
		} else if (diffInHours < 24 * 7) {
			return `${Math.floor(diffInHours / 24)}d ago`;
		} else {
			return date.toLocaleDateString();
		}
	};

	return (
		<div className="flex h-full w-80 flex-col border-r border-gray-800 bg-gray-900">
			{/* Header with Logo and New Chat */}
			<div className="flex items-center justify-between border-b border-gray-800 p-4">
				<Link href="/">
					<div className="flex items-center gap-2">
						<Image
							src="/logo.png"
							alt="Jino Logo"
							width={28}
							height={28}
						/>
						<span className="text-xl font-semibold text-white">Jino</span>
					</div>
				</Link>
				<button
					onClick={showCreateDialog}
					className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
				>
					<Plus className="h-4 w-4" />
					New Chat
				</button>
			</div>

			{/* Chat List */}
			<div className="flex-1 overflow-y-auto px-2 py-4">
				<h3 className="mb-2 px-2 font-medium text-gray-400">Chats</h3>
				{chats.length === 0 ? (
					<div className="px-2 py-4 text-center">
						<p className="text-sm text-gray-400">No chats yet</p>
						<p className="text-xs text-gray-500 mt-1">
							Create your first chat to get started
						</p>
					</div>
				) : (
					<div className="space-y-1">
						{chats.map((chat) => {
							const isActive = pathname === `/chat/${chat.id}`;
							const isEditing = editingChatId === chat.id;

							return (
								<div
									key={chat.id}
									className={`group relative rounded-lg px-3 py-2 transition-colors ${
										isActive
											? "bg-primary/10 border-l-2 border-primary"
											: "hover:bg-gray-800"
									}`}
								>
									{isEditing ? (
										<div className="flex items-center gap-2">
											<input
												type="text"
												value={editingTitle}
												onChange={(e) =>
													setEditingTitle(e.target.value)
												}
												onKeyDown={(e) => handleKeyPress(e, chat.id)}
												className="flex-1 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary"
												autoFocus
											/>
											<button
												onClick={() => saveChatTitle(chat.id)}
												className="text-green-400 hover:text-green-300 text-sm"
											>
												Save
											</button>
											<button
												onClick={cancelEditing}
												className="text-gray-400 hover:text-gray-300 text-sm"
											>
												Cancel
											</button>
										</div>
									) : (
										<>
											<Link
												href={`/chat/${chat.id}`}
												className="block cursor-pointer"
											>
												<div className="flex items-start justify-between">
													<div className="flex-1 min-w-0">
														<p className="truncate text-sm font-medium text-white">
															{chat.title}
														</p>
														{chat.lastMessage && (
															<p className="truncate text-xs text-gray-400 mt-1">
																{chat.lastMessage}
															</p>
														)}
														<span className="text-xs text-gray-400">
															{formatTimestamp(chat.timestamp)}
														</span>
													</div>
												</div>
											</Link>

											{/* Edit and Delete buttons */}
											<div className="absolute right-2 bottom-2 flex  gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
												<button
													onClick={() =>
														startEditing(chat.id, chat.title)
													}
													className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
													title="Edit chat title"
												>
													<Edit className="h-4 w-4" />
												</button>
												<button
													onClick={() => deleteChat(chat.id)}
													className="p-1 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded transition-colors"
													title="Delete chat"
												>
													<Trash2 className="h-4 w-4" />
												</button>
											</div>
										</>
									)}
								</div>
							);
						})}
					</div>
				)}
			</div>

			{/* Name Chat Dialog */}
			{showNameDialog && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
					<div className="bg-gray-800 rounded-lg p-6 w-96 max-w-[90vw]">
						<h3 className="text-lg font-semibold text-white mb-4">
							Name Your Chat
						</h3>
						<input
							type="text"
							value={chatName}
							onChange={(e) => setChatName(e.target.value)}
							placeholder="Enter chat name..."
							className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-primary mb-4"
							autoFocus
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									createNewChat();
								} else if (e.key === "Escape") {
									setShowNameDialog(false);
								}
							}}
						/>
						<div className="flex justify-end gap-2">
							<button
								onClick={() => setShowNameDialog(false)}
								className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
							>
								Cancel
							</button>
							<button
								onClick={createNewChat}
								disabled={!chatName.trim() || isCreating}
								className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
							>
								{isCreating ? "Creating..." : "Create Chat"}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
