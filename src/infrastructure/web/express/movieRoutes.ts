import { Router } from "express";
import { PrismaClient } from "@prisma/client";

// Importaciones de Infraestructura, Dominio y Presentación
import { PrismaMovieRepository } from "../../database/PrismaMovieRepository";
import { CreateMovieUseCase } from "../../../domain/use-cases/CreateMovieUseCase";
import { GetMoviesUseCase } from "../../../domain/use-cases/GetMoviesUseCase";
import { UpdateMovieUseCase } from "../../../domain/use-cases/UpdateMovieUseCase";
import { DeleteMovieUseCase } from "../../../domain/use-cases/DeleteMovieUseCase";
import { MovieController } from "../../../presentation/controllers/MovieController";

export const buildMovieRouter = (prisma: PrismaClient): Router => {
  const router = Router();

  // 1. Instanciar Repositorio
  const repository = new PrismaMovieRepository(prisma);

  // 2. Instanciar Casos de Uso (Inyectando el repositorio)
  const createUseCase = new CreateMovieUseCase(repository);
  const getUseCase = new GetMoviesUseCase(repository);
  const updateUseCase = new UpdateMovieUseCase(repository);
  const deleteUseCase = new DeleteMovieUseCase(repository);

  // 3. Instanciar el Controlador (Inyectando los casos de uso)
  const controller = new MovieController(
    createUseCase,
    getUseCase,
    updateUseCase,
    deleteUseCase,
  );

  // 4. Conectar rutas a los métodos del controlador (con catchAsync para errores)
  router.post("/", controller.create);
  router.get("/", controller.getAll);
  router.patch("/:id", controller.update);
  router.delete("/:id", controller.delete);

  return router;
};
