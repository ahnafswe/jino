import Image from "next/image";
import Link from "next/link";

export function Footer() {
	return (
		<footer className="bg-gray-950">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
					{/* Company Info */}
					<div className="col-span-1 md:col-span-2">
						<div className="flex items-center space-x-2 mb-4">
							<div className="w-8 h-8">
								<Image
									src="/logo.png"
									alt="Logo"
									width={32}
									height={32}
								/>
							</div>
							<span className="text-2xl font-bold">Jino</span>
						</div>
						<p className="text-gray-400 mb-4 max-w-md">
							A next-generation AI assistant built for technical accuracy. Built
							for tech people who demand accuracy and efficiency.
						</p>
					</div>

					{/* Product Links */}
					<div>
						<h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
							Product
						</h3>
						<ul className="space-y-2">
							<li>
								<Link
									href="#features"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Features
								</Link>
							</li>
							<li>
								<Link
									href="/pricing"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Pricing
								</Link>
							</li>
							<li>
								<Link
									href="/docs"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Documentation
								</Link>
							</li>
							<li>
								<Link
									href="/chat"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Try Jino
								</Link>
							</li>
						</ul>
					</div>

					{/* Company Links */}
					<div>
						<h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
							Company
						</h3>
						<ul className="space-y-2">
							<li>
								<Link
									href="#about"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									About
								</Link>
							</li>
							<li>
								<Link
									href="#blog"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Blog
								</Link>
							</li>
							<li>
								<Link
									href="#careers"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Careers
								</Link>
							</li>
							<li>
								<Link
									href="#contact"
									className="text-gray-600 hover:text-primary transition-colors"
								>
									Contact
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="border-t border-gray-200 mt-8 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-600 text-sm">
							© 2024 Jino AI. All rights reserved.
						</p>
						<div className="flex space-x-6 mt-4 md:mt-0">
							<Link
								href="#privacy"
								className="text-gray-600 hover:text-primary transition-colors text-sm"
							>
								Privacy Policy
							</Link>
							<Link
								href="#terms"
								className="text-gray-600 hover:text-primary transition-colors text-sm"
							>
								Terms of Service
							</Link>
							<Link
								href="#cookies"
								className="text-gray-600 hover:text-primary transition-colors text-sm"
							>
								Cookie Policy
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
