import Link from "next/link";
import { Check, X, Zap, Crown } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Simple, transparent pricing for Jino AI. Free plan with powerful features for developers.",
};

export default function PricingPage() {
	return (
		<div className="min-h-screen py-16">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
						Simple, Transparent <span className="text-primary">Pricing</span>
					</h1>
					<p className="text-xl text-gray-300 max-w-2xl mx-auto">
						Powerful AI assistance with no hidden costs. Start building with Jino
						today.
					</p>
				</div>

				{/* Pricing Card */}
				<div className="max-w-md mx-auto">
					<div className="bg-gray-900/75 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl">
						{/* Plan Header */}
						<div className="text-center mb-3">
							<div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full mb-2">
								<Crown className="h-6 w-6 text-white" />
							</div>
							<h2 className="text-3xl font-bold text-white mb-1">Free</h2>
							<p className="text-gray-300">Everything you need</p>
						</div>

						{/* Price */}
						<div className="text-center mb-4">
							<div className="text-4xl font-bold text-white mb-2">
								$0<span className="text-2xl text-gray-400">/month</span>
							</div>
							<p className="text-gray-400">No credit card required</p>
						</div>

						{/* Features List */}
						<div className="space-y-1 mb-4">
							<h3 className="text-lg font-semibold text-white">
								Included Features:
							</h3>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">1M+ input tokens</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">65K+ output tokens</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">
									15 prompts per minute (RPM)
								</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">~250 prompts per day</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">Chain of Thought (CoT)</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">Sandboxed code execution</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">
									Real-time web retrieval (RAG)
								</span>
							</div>

							<div className="flex items-center space-x-2">
								<Check className="h-5 w-5 text-green-400 shrink-0" />
								<span className="text-gray-300">URL parsing/scraping</span>
							</div>
						</div>

						{/* Excluded Features */}
						<div className="space-y-1 mb-6">
							<h3 className="text-lg font-semibold text-white">Not Included:</h3>

							<div className="flex items-center space-x-2">
								<X className="h-5 w-5 text-red-400 shrink-0" />
								<span className="text-gray-300">Audio synthesis</span>
							</div>

							<div className="flex items-center space-x-2">
								<X className="h-5 w-5 text-red-400 shrink-0" />
								<span className="text-gray-300">
									Synthetic image generation
								</span>
							</div>
						</div>

						{/* CTA Button */}
						<Link
							href="/sign-up"
							className="w-full inline-flex items-center justify-center px-4 py-3 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-lg transition-all transform duration-200 hover:scale-105 shadow-lg hover:shadow-primary/25"
						>
							<Zap className="h-5 w-5 mr-2" />
							Get Started Free
						</Link>

						{/* Additional Info */}
						<p className="text-center text-sm text-gray-400 mt-4">
							No setup fees, no hidden costs, no credit card required.
						</p>
					</div>
				</div>

				{/* Footer Note */}
				<div className="text-center mt-8">
					<p className="text-gray-400">
						Have questions?{" "}
						<Link
							href="/#faq"
							className="text-primary hover:text-primary/80"
						>
							Check our FAQ
						</Link>
						.
					</p>
				</div>
			</div>
		</div>
	);
}
