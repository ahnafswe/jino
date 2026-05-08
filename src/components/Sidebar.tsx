import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

interface Chat {
	id: string;
	title: string;
	lastMessage: string;
	timestamp: string;
}

const sampleChats: Chat[] = [
	{
		id: "1",
		title: "Getting started with Next.js",
		lastMessage: "How do I set up a new Next.js project?",
		timestamp: "2 hours ago",
	},
	{
		id: "2",
		title: "React hooks optimization",
		lastMessage: "Best practices for useEffect",
		timestamp: "1 day ago",
	},
	{
		id: "3",
		title: "TypeScript configuration",
		lastMessage: "How to configure tsconfig.json",
		timestamp: "3 days ago",
	},
	{
		id: "4",
		title: "API integration",
		lastMessage: "Setting up TanStack Query",
		timestamp: "1 week ago",
	},
];

export function Sidebar() {
	return (
		<div className="flex h-full w-80 flex-col border-r border-gray-800/75 bg-gray-900/40">
			{/* Header with Logo and New Chat */}
			<div className="flex items-center justify-between border-b border-gray-800/75 p-4">
				<div className="flex items-center gap-2">
					<Image
						src="/logo.png"
						alt="Jino Logo"
						width={24}
						height={24}
						className="rounded-lg"
					/>
					<span className="text-lg font-semibold text-white">Jino</span>
				</div>
        <Link
          href="/chat"
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          New Chat
        </Link>
			</div>

			{/* Chat List */}
			<div className="flex-1 overflow-y-auto px-2 py-4">
				<h3 className="mb-2 px-2 text-sm font-medium text-gray-400">Recent Chats</h3>
				<div className="space-y-1">
					{sampleChats.map((chat) => (
						<div
							key={chat.id}
							className="group cursor-pointer rounded-lg py-2 px-3 hover:bg-gray-800/50 transition-colors"
						>
							<div className="flex items-start justify-between">
								<div className="flex-1 min-w-0">
									<p className="truncate text-sm font-medium text-white">
										{chat.title}
									</p>
									<p className="truncate text-xs text-gray-400 mt-1">
										{chat.lastMessage}
									</p>
								</div>
								<span className="ml-2 text-xs text-gray-500">
									{chat.timestamp}
								</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
