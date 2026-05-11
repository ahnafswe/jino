import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Explore",
	description:
		"A high-performance, analytical AI assistant engineered for precision and technical excellence. Built for developers who demand accuracy and efficiency.",
};
import {
	Code,
	Zap,
	Shield,
	MessageSquare,
	Users,
	Star,
	CheckCircle,
	ArrowRight,
	Cpu,
	Globe,
	Database,
	Lock,
} from "lucide-react";
import { Accordion } from "@/components/Accordion";

export default async function Home() {
	return (
		<div className="min-h-screen bg-gray-950">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 py-20">
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
						<div className="text-center lg:text-left">
							<h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
								Meet <span className="text-primary">Jino</span>
							</h1>
							<p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
								A high-performance, analytical AI assistant engineered for
								precision and technical excellence. Built for developers who
								demand accuracy and efficiency.
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
								<Link
									href="/sign-up"
									className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-primary/25"
								>
									Get Started Free
									<ArrowRight className="ml-2 h-5 w-5" />
								</Link>
								<Link
									href="#features"
									className="inline-flex items-center px-8 py-4 border-2 border-gray-600 hover:border-primary text-gray-300 hover:text-primary text-lg font-semibold rounded-lg transition-all hover:bg-gray-800/50"
								>
									Learn More
								</Link>
							</div>
						</div>
						<div className="flex justify-center lg:justify-end">
							<div className="relative">
								<Image
									src="/artificial-intelligence.jpg"
									alt="Jino AI"
									width={400}
									height={400}
									className="rounded-3xl"
									priority
								/>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section
				id="features"
				className="py-20 bg-gray-900"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-white mb-4">
							Powerful Features for Modern Development
						</h2>
						<p className="text-xl text-gray-300 max-w-2xl mx-auto">
							Everything you need to build, debug, and optimize your code with
							confidence.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<Code className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Code Analysis
							</h3>
							<p className="text-gray-300">
								Deep code understanding with intelligent suggestions for
								improvements and optimizations.
							</p>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<Zap className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Lightning Fast
							</h3>
							<p className="text-gray-300">
								Sub-second response times with advanced caching and optimization
								techniques.
							</p>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<Shield className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Secure & Private
							</h3>
							<p className="text-gray-300">
								Your code and conversations are encrypted and never shared with
								third parties.
							</p>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<MessageSquare className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Natural Conversations
							</h3>
							<p className="text-gray-300">
								Chat naturally about your code with contextual understanding and
								memory.
							</p>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<Users className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Team Collaboration
							</h3>
							<p className="text-gray-300">
								Share insights and collaborate with your team on complex
								technical challenges.
							</p>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all group">
							<Star className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Premium Support
							</h3>
							<p className="text-gray-300">
								Direct access to our engineering team for complex issues and
								custom solutions.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Technology Stack Section */}
			<section className="py-20 bg-gray-800">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-white mb-4">
							Built with Modern Technology
						</h2>
						<p className="text-xl text-gray-300">
							Powered by cutting-edge AI and robust infrastructure.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						<div className="text-center p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl">
							<Cpu className="h-16 w-16 text-primary mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Advanced AI Models
							</h3>
							<p className="text-gray-300">
								Powered by state-of-the-art language models for unparalleled
								code understanding.
							</p>
						</div>

						<div className="text-center p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl">
							<Database className="h-16 w-16 text-primary mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Scalable Database
							</h3>
							<p className="text-gray-300">
								High-performance PostgreSQL with optimized queries for instant
								responses.
							</p>
						</div>

						<div className="text-center p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl">
							<Globe className="h-16 w-16 text-primary mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Global Infrastructure
							</h3>
							<p className="text-gray-300">
								Distributed across multiple regions for low-latency access
								worldwide.
							</p>
						</div>

						<div className="text-center p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl">
							<Lock className="h-16 w-16 text-primary mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-white mb-2">
								Enterprise Security
							</h3>
							<p className="text-gray-300">
								End-to-end encryption with SOC 2 compliance and regular security
								audits.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Use Cases Section */}
			<section className="py-20 bg-gray-900">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-white mb-4">
							Perfect for Every Development Task
						</h2>
						<p className="text-xl text-gray-300">
							From debugging to architecture design, Jino adapts to your workflow.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<CheckCircle className="h-8 w-8 text-green-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">Debugging</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Quickly identify and fix bugs with step-by-step analysis and
								suggested solutions.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• Runtime error analysis</li>
								<li>• Logic flow debugging</li>
								<li>• Performance bottleneck identification</li>
							</ul>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<Code className="h-8 w-8 text-blue-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">
									Code Review
								</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Get comprehensive code reviews with best practices and
								optimization suggestions.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• Security vulnerability detection</li>
								<li>• Code quality improvements</li>
								<li>• Architecture recommendations</li>
							</ul>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<Database className="h-8 w-8 text-purple-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">
									Architecture Design
								</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Design scalable systems with expert guidance on patterns and
								technologies.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• System design planning</li>
								<li>• Technology stack selection</li>
								<li>• Scalability considerations</li>
							</ul>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<Users className="h-8 w-8 text-orange-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">
									Team Collaboration
								</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Share insights and collaborate with your team on complex
								technical challenges.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• Knowledge sharing</li>
								<li>• Code explanation</li>
								<li>• Technical documentation</li>
							</ul>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<Zap className="h-8 w-8 text-yellow-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">
									Learning & Growth
								</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Accelerate your learning with personalized explanations and code
								examples.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• Concept explanations</li>
								<li>• Code examples</li>
								<li>• Best practice guidance</li>
							</ul>
						</div>

						<div className="p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-primary/50 transition-all">
							<div className="flex items-center mb-4">
								<Globe className="h-8 w-8 text-cyan-400 mr-3" />
								<h3 className="text-xl font-semibold text-white">
									API Integration
								</h3>
							</div>
							<p className="text-gray-300 mb-4">
								Seamlessly integrate with third-party services and APIs.
							</p>
							<ul className="text-sm text-gray-400 space-y-1">
								<li>• API design guidance</li>
								<li>• Integration patterns</li>
								<li>• Error handling strategies</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="py-20 bg-primary">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
						<div className="text-white">
							<div className="text-4xl font-bold mb-2">10+</div>
							<div className="text-lg text-gray-100">Active Users</div>
						</div>
						<div className="text-white">
							<div className="text-4xl font-bold mb-2">97%</div>
							<div className="text-lg text-gray-100">Uptime</div>
						</div>
						<div className="text-white">
							<div className="text-4xl font-bold mb-2">&lt;900ms</div>
							<div className="text-lg text-gray-100">Avg. Response Time</div>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 bg-gray-950 text-white">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-4xl font-bold mb-4">
						Ready to Experience the Future of AI Development?
					</h2>
					<p className="text-xl text-gray-300 mb-8">
						Join thousands of developers who have already transformed their workflow
						with Jino.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Link
							href="/sign-up"
							className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-lg transition-colors"
						>
							Start Building Today
						</Link>
						<Link
							href="/sign-in"
							className="inline-flex items-center px-8 py-4 border-2 border-gray-600 hover:border-primary text-gray-300 hover:text-white text-lg font-semibold rounded-lg transition-colors"
						>
							Sign In to Continue
						</Link>
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section
				id="faq"
				className="py-20 bg-gray-800"
			>
				<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-white mb-4">
							Frequently Asked Questions
						</h2>
						<p className="text-xl text-gray-300">
							Everything you need to know about Jino.
						</p>
					</div>

					<div className="space-y-4">
						<Accordion
							title="Why is it named Jino?"
							content="It's derived from the Japanese term 'Jinko Chino' which just means 'Artificial Intelligence'. It's pronounced 'Jee-no', not 'Jai-no'."
						/>

						<Accordion
							title="Jino vs other AI assistants"
							content={`Firstly, "Comparison is the thief of joy". Secondly, at least Jino throws less fluff and more information.`}
						/>

						<Accordion
							title="Can I use Jino for non-technical tasks?"
							content="Of course. While Jino is engineered for technical excellence, its analytical framework works for anything requiring logic."
						/>

						<Accordion
							title="What programming languages does Jino support?"
							content="Jino supports all major programming languages including JavaScript, TypeScript, Python, Java, C++, Go, Rust, PHP, and many more."
						/>

						<Accordion
							title="How does Jino handle technical hallucinations?"
							content="Don't worry. If Jino doesn't know the answer to a technical case, it will tell you directly instead of making up a imperfect answer."
						/>

						<Accordion
							title="What's included in the free plan?"
							content="Everything. There's no plan where you have to pay, chill."
						/>
					</div>
				</div>
			</section>
		</div>
	);
}
