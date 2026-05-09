"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export function Navbar() {
	const { userId, isLoaded } = useAuth();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const isAuthenticated = isLoaded && !!userId;

	return (
		<nav className="bg-background/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<Link
						href="/"
						className="flex items-center space-x-2"
					>
						<div className="w-8 h-8">
							<Image
								src="/logo.png"
								alt="Logo"
								width={32}
								height={32}
							/>
						</div>
						<span className="text-2xl font-bold">Jino</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8 text-lg">
						<Link
							href="/"
							className="text-gray-300 hover:text-primary transition-colors font-medium"
						>
							Home
						</Link>
						<Link
							href="/pricing"
							className="text-gray-300 hover:text-primary transition-colors font-medium"
						>
							Pricing
						</Link>
						<Link
							href="/docs"
							className="text-gray-300 hover:text-primary transition-colors font-medium"
						>
							Docs
						</Link>
					</div>

					{/* Desktop Auth Buttons */}
					<div className="hidden md:flex items-center space-x-4">
						{isAuthenticated ? (
							<>
								<UserButton
									appearance={{
										elements: {
											avatarBox: "size-9!",
										},
									}}
								/>
								<Link
									href="/chat"
									className="bg-primary hover:bg-primary/90 px-6 py-2 rounded-lg font-medium transition-colors"
								>
									Chat
								</Link>
							</>
						) : (
							<>
								<Link
									href="/sign-in"
									className="hover:text-primary transition-colors font-medium px-4 py-2"
								>
									Sign In
								</Link>
								<Link
									href="/sign-up"
									className="bg-primary hover:bg-primary/90 px-6 py-2 rounded-lg font-medium transition-colors"
								>
									Sign Up
								</Link>
							</>
						)}
					</div>

					{/* Mobile menu button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="md:hidden p-2 rounded-md text-gray-300 hover:text-primary hover:bg-gray-900"
					>
						{isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
					</button>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className="md:hidden border-t border-gray-700 py-4">
						<div className="flex flex-col space-y-4">
							<Link
								href="/"
								className="text-gray-700 hover:text-primary transition-colors font-medium"
								onClick={() => setIsMenuOpen(false)}
							>
								Home
							</Link>
							<Link
								href="/chat"
								className="text-gray-700 hover:text-primary transition-colors font-medium"
								onClick={() => setIsMenuOpen(false)}
							>
								Chat
							</Link>
							<Link
								href="/pricing"
								className="text-gray-700 hover:text-primary transition-colors font-medium"
								onClick={() => setIsMenuOpen(false)}
							>
								Pricing
							</Link>
							<Link
								href="/docs"
								className="text-gray-700 hover:text-primary transition-colors font-medium"
								onClick={() => setIsMenuOpen(false)}
							>
								Docs
							</Link>

							{!isAuthenticated && (
								<div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
									<Link
										href="/sign-in"
										className="hover:text-primary transition-colors font-medium"
										onClick={() => setIsMenuOpen(false)}
									>
										Sign In
									</Link>
									<Link
										href="/sign-up"
										className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors"
										onClick={() => setIsMenuOpen(false)}
									>
										Sign Up
									</Link>
								</div>
							)}
						</div>
					</div>
				)}
			</div>
		</nav>
	);
}
