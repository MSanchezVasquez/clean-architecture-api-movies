// src/app.ts
import express from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { envs } from "./config/envs";
import { buildMovieRouter } from "./infrastructure/web/express/movieRoutes";

export const app = express();
app.use(express.json());

// Inicializar Prisma para la app
const adapter = new PrismaPg({
  connectionString: envs.DATABASE_URL!,
});
export const prisma = new PrismaClient({ adapter });

// Montar el enrutador
app.use("/api/movies", buildMovieRouter(prisma));
