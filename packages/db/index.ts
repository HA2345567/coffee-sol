import { config } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "./generated/prisma/client";

const currentDir = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(currentDir, ".env") });

export const prismaClient = new PrismaClient();
