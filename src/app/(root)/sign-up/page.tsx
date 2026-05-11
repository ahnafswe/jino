import { SignUp } from "@clerk/nextjs";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Sign Up",
	description: "Create your Jino AI account and start building with AI assistance.",
};

export default function SignUpPage() {
	return (
		<div className="py-16 flex items-center justify-center bg-background">
			<div className="w-full max-w-md">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-white mb-2">Join Jino</h1>
					<p className="text-gray-400">Create your account to get started</p>
				</div>
				<div className="w-full flex justify-center">
					<SignUp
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
