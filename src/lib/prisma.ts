import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
	prisma: PrismaClient | undefined;
};

// Lazy-loaded Prisma client
let _prisma: PrismaClient | null = null;

const getPrismaClient = (): PrismaClient => {
	if (!_prisma) {
		console.log("Prisma: Creating new client");
		console.log("Prisma: DATABASE_URL available:", !!process.env.DATABASE_URL);

		try {
			// Create a connection pool
			const connectionString = process.env.DATABASE_URL;
			const pool = new Pool({ connectionString });

			// Create the adapter
			const adapter = new PrismaPg(pool);

			_prisma = new PrismaClient({
				adapter,
				log: ["query", "error", "warn"],
			});
			console.log("Prisma: Client created successfully with adapter");

			if (process.env.NODE_ENV !== "production") {
				globalForPrisma.prisma = _prisma;
			}
		} catch (error) {
			console.error("Prisma: Failed to create client:", error);
			throw error;
		}
	}
	return _prisma;
};

// Export a function that returns the client
export const getPrisma = getPrismaClient;
