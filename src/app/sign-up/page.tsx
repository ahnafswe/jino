import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="w-full max-w-md">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-white mb-2">Join Jino</h1>
					<p className="text-gray-400">Create your account to get started</p>
				</div>
				<div className="w-full flex flex-col items-center">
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
