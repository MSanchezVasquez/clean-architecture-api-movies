// src/server.ts
import express from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { envs } from "./config/envs";
import { buildMovieRouter } from "./infrastructure/web/express/movieRoutes";
// import { globalErrorHandler } from "./presentation/middlewares/errorHandler";

const app = express();
app.use(express.json());

const adapter = new PrismaPg({
  connectionString: envs.DATABASE_URL!,
});

// 1. Inicializar Infraestructura (Prisma consumiendo la variable segura)
const prisma = new PrismaClient({ adapter });

// 2. Montar el enrutador orquestado
app.use("/api/movies", buildMovieRouter(prisma));

// 3. Red de seguridad global (Siempre al final)
// app.use(globalErrorHandler);

// 4. Arranque Fail-Fast
app.listen(envs.PORT, () => {
  console.log(
    `🎬 API de Películas corriendo en el puerto ${envs.PORT} | Modo: ${envs.NODE_ENV}`,
  );
});
