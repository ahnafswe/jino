import { SignIn } from "@clerk/nextjs";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Sign In",
	description: "Sign in to your Jino AI account to continue your conversations.",
};

export default function SignInPage() {
	return (
		<div className="py-16 flex items-center justify-center bg-background">
			<div className="w-full max-w-md">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-white mb-2">Welcome to Jino</h1>
					<p className="text-gray-400">Sign in to continue to your account</p>
				</div>
				<div className="w-full flex justify-center">
					<SignIn
						appearance={{
							options: {
								logoImageUrl: "/logo.png",
								logoLinkUrl: "http://localhost:3000",
								showOptionalFields: true,
							},
							variables: {
								colorPrimary: "#155dfc",
								colorBackground: "#131517",
								colorForeground: "#f5f5fa",
								colorPrimaryForeground: "#f5f5fa",
								colorInput: "#1b1d1f",
								borderRadius: "0.5rem",
							},
						}}
					/>
				</div>
			</div>
		</div>
	);
}
