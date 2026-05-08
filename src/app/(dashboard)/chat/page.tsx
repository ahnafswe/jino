"use client";

import { useState, useEffect } from "react";
import { Send, Square } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { ChatMessage, generateGeminiResponse, convertToGeminiHistory } from "@/lib/gemini";

export default function ChatPage() {
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [input, setInput] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [abortController, setAbortController] = useState<AbortController | null>(null);

	useEffect(() => {
		return () => {
			if (abortController) {
				abortController.abort();
			}
		};
	}, [abortController]);

	const stopGeneration = () => {
		if (abortController) {
			abortController.abort();
			setAbortController(null);
			setIsLoading(false);
		}
	};

	const sendMessage = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!input.trim() || isLoading) return;

		const userMessage: ChatMessage = {
			id: Date.now().toString(),
			role: "user",
			content: input.trim(),
			timestamp: new Date(),
		};

		setMessages((prev) => [...prev, userMessage]);
		setInput("");
		setIsLoading(true);

		const controller = new AbortController();
		setAbortController(controller);

		try {
			const history = convertToGeminiHistory([...messages, userMessage]);

			const response = await generateGeminiResponse(
				userMessage.content,
				history,
				controller.signal,
			);

			if (response.success) {
				const assistantMessage: ChatMessage = {
					id: (Date.now() + 1).toString(),
					role: "assistant",
					content: response.text,
					timestamp: new Date(),
				};
				setMessages((prev) => [...prev, assistantMessage]);
			} else if (response.aborted) {
				return;
			} else {
				const errorMessage: ChatMessage = {
					id: (Date.now() + 1).toString(),
					role: "assistant",
					content: `Error: ${response.error}`,
					timestamp: new Date(),
				};
				setMessages((prev) => [...prev, errorMessage]);
			}
		} catch (error) {
			if (!(error instanceof Error) || error.name !== "AbortError") {
				const errorMessage: ChatMessage = {
					id: (Date.now() + 1).toString(),
					role: "assistant",
					content: "Sorry, I encountered an error. Please try again.",
					timestamp: new Date(),
				};
				setMessages((prev) => [...prev, errorMessage]);
			}
		} finally {
			setIsLoading(false);
			setAbortController(null);
		}
	};

	return (
		<div className="flex h-full flex-col">
			{/* Chat Messages */}
			<div className="flex-1 overflow-y-auto p-4 space-y-4">
				{messages.length === 0 && (
					<div className="flex items-center justify-center h-full">
						<div className="text-center">
							<h2 className="text-gray-400 text-2xl font-semibold mb-2">
								Welcome to <span className="text-blue-500">Jino</span>
							</h2>
							<p className="text-gray-500">Start a conversation with Jino AI</p>
						</div>
					</div>
				)}

				{messages.map((message) => (
					<div
						key={message.id}
						className={`flex ${
							message.role === "user" ? "justify-end" : "justify-start"
						}`}
					>
						<div
							className={`max-w-[80%] px-4 py-2 ${
								message.role === "user"
									? "bg-primary text-white rounded-xl"
									: "bg-gray-800 text-gray-100 rounded-2xl"
							}`}
						>
							{message.role === "user" ? (
								<p className="whitespace-pre-wrap m-0">{message.content}</p>
							) : (
								<div className="m-0 text-gray-100">
									<ReactMarkdown
										remarkPlugins={[remarkMath, remarkGfm]}
										rehypePlugins={[rehypeHighlight]}
										components={{
											p: ({ children }) => (
												<p className="mb-2 last:mb-0 leading-relaxed">
													{children}
												</p>
											),
											h1: ({ children }) => (
												<h1 className="text-xl font-bold mb-3 mt-4 first:mt-0">
													{children}
												</h1>
											),
											h2: ({ children }) => (
												<h2 className="text-lg font-bold mb-2 mt-3">
													{children}
												</h2>
											),
											h3: ({ children }) => (
												<h3 className="text-base font-semibold mb-2 mt-3">
													{children}
												</h3>
											),
											ul: ({ children }) => (
												<ul className="list-disc list-inside mb-2 space-y-1">
													{children}
												</ul>
											),
											ol: ({ children }) => (
												<ol className="list-decimal list-inside mb-2 space-y-1">
													{children}
												</ol>
											),
											li: ({ children }) => (
												<li className="leading-relaxed">{children}</li>
											),
											strong: ({ children }) => (
												<strong className="font-semibold">
													{children}
												</strong>
											),
											em: ({ children }) => (
												<em className="italic">{children}</em>
											),
											del: ({ children }) => (
												<del className="line-through opacity-70">
													{children}
												</del>
											),
											code: ({ className, children, ...props }) => {
												const isInline = !className;
												return isInline ? (
													<code
														className="bg-gray-700 px-1.5 py-0.5 rounded-md text-sm font-mono"
														{...props}
													>
														{children}
													</code>
												) : (
													<code
														className={`rounded-2xl ${className}`}
														{...props}
													>
														{children}
													</code>
												);
											},
											pre: ({ children }) => (
												<pre className="bg-gray-900 p-3 rounded-md overflow-x-auto my-2 text-sm">
													{children}
												</pre>
											),
											blockquote: ({ children }) => (
												<blockquote className="border-l-4 border-gray-600 pl-4 my-2 italic text-gray-300">
													{children}
												</blockquote>
											),
											table: ({ children }) => (
												<div className="overflow-x-auto my-2">
													<table className="min-w-full border border-gray-700">
														{children}
													</table>
												</div>
											),
											th: ({ children }) => (
												<th className="border border-gray-700 px-3 py-2 bg-gray-800 font-semibold text-left">
													{children}
												</th>
											),
											td: ({ children }) => (
												<td className="border border-gray-700 px-3 py-2">
													{children}
												</td>
											),
										}}
									>
										{message.content}
									</ReactMarkdown>
								</div>
							)}
							<span className="text-sm text-gray-400 font-medium mt-4 block">
								{message.timestamp.toLocaleString(undefined, {
									day: "numeric",
									month: "short",
									year: "numeric",
									hour: "numeric",
									minute: "2-digit",
									hour12: true,
								})}
							</span>
						</div>
					</div>
				))}

				{isLoading && (
					<div className="flex justify-start">
						<div className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 max-w-[80%]">
							<div className="flex items-center space-x-2">
								<div className="flex space-x-1">
									<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
									<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-250"></div>
									<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-500"></div>
								</div>
								<span className="text-sm">Thinking...</span>
							</div>
						</div>
					</div>
				)}
			</div>

			{/* Input Form */}
			<div className="border-t border-gray-800 p-4">
				<form
					onSubmit={sendMessage}
					className="flex gap-2"
				>
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="Type your message..."
						className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
						disabled={isLoading}
					/>
					{isLoading ? (
						<button
							type="button"
							onClick={stopGeneration}
							className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
							title="Stop generation"
						>
							<Square className="size-5" />
						</button>
					) : (
						<button
							type="submit"
							disabled={!input.trim()}
							className="bg-primary hover:bg-primary/90 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-300 text-white p-2 rounded-lg transition-colors"
						>
							<Send className="size-5" />
						</button>
					)}
				</form>
			</div>
		</div>
	);
}
