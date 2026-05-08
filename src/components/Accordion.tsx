'use client';

import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

export function Accordion({ title, content }: { title: string; content: string }) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="border border-gray-800 rounded-lg bg-gray-900/50">
			<button
				className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors group"
				onClick={() => setIsOpen(!isOpen)}
			>
				<h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
					{title}
				</h3>
				{isOpen ? (
					<ChevronDown className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
				) : (
					<ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
				)}
			</button>
			{isOpen && (
				<div className="px-6 pb-4 border-t border-gray-800">
					<p className="text-gray-300 leading-relaxed pt-4">{content}</p>
				</div>
			)}
		</div>
	);
}