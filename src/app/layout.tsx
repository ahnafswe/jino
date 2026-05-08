import type { Metadata, Viewport } from "next";
import { Fira_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { QueryProvider } from "@/providers/QueryProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const firaSans = Fira_Sans({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	variable: "--font-fira-sans",
});

export const viewport: Viewport = {
	themeColor: "#0b0f13",
	colorScheme: "dark",
};

export const metadata: Metadata = {
	title: {
		default: "Jino",
		template: "%s | Jino",
	},
	description:
		"A high-performance, analytical AI assistant engineered for precision and technical excellence.",
	keywords: [
		"AI Assistant",
		"Technical AI",
		"AI Chatbot",
		"Jino",
		"Software Engineering Tool",
		"Gemini Alternatives",
	],
	authors: [{ name: "Neo" }],
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://jino-ai.vercel.app",
		siteName: "Jino",
		title: "Jino",
		description: "Built for speed and technical accuracy.",
		// images: [
		// 	{
		// 		url: "/og-image.png",
		// 		width: 1200,
		// 		height: 630,
		// 		alt: "Jino AI Interface",
		// 	},
		// ],
	},
	twitter: {
		card: "summary_large_image",
		title: "Jino",
		description: "Built for speed and technical accuracy.",
		creator: "@ahnafswe",
	},
	robots: "index, follow",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ClerkProvider>
			<html
				lang="en"
				className="h-full scroll-smooth"
			>
				<body
					className={`${firaSans.variable} min-h-full bg-background text-foreground antialiased`}
				>
					<QueryProvider>
						<Navbar />
						<main className="min-h-[calc(100vh-64px)]">{children}</main>
						<Footer />
					</QueryProvider>
				</body>
			</html>
		</ClerkProvider>
	);
}
