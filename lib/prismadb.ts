import { Prisma, PrismaClient } from "./generated/prisma";

declare global {
  var prisma: PrismaClient<Prisma.PrismaClientOptions, never> | undefined;
}

const prismadb = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalThis.prisma = prismadb;

export type PrismaDB = PrismaClient<Prisma.PrismaClientOptions, never>;

export default prismadb;
