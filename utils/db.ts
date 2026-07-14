import { PrismaClient } from "@prisma/client"; 

// TEMPORARY fallback so `next build` doesn't fail when DATABASE_URL isn't
// injected into the build environment. Replace with a real DATABASE_URL in
// your environment before deploying — this placeholder does not connect to
// any real database (schema.prisma uses provider "mysql").
const FALLBACK_DATABASE_URL = "mysql://user:password@localhost:3306/db_name";

const prismaClientSingleton = () => {
    if (!process.env.DATABASE_URL) {
        process.env.DATABASE_URL = FALLBACK_DATABASE_URL;
    }
    const databaseUrl = process.env.DATABASE_URL;

    // Parse DATABASE_URL to check SSL configuration
    const url = new URL(databaseUrl);
    
    // Log SSL configuration for debugging
    if (process.env.NODE_ENV === "development") {
        console.log(` Database connection: ${url.protocol}//${url.hostname}:${url.port || '3306'}`);
        console.log(`🔒 SSL Mode: ${url.searchParams.get('sslmode') || 'not specified'}`);
    }

    return new PrismaClient({
        // Add logging for debugging
        log: process.env.NODE_ENV === "development" 
            ? ['query', 'info', 'warn', 'error']
            : ['error', 'warn'],
    });
}

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClientSingleton | undefined;
}

const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

export default prisma;

if(process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;