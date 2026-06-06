import { Request, Response } from "express";
import { z } from "zod";
import { CreateMovieUseCase } from "../../domain/use-cases/CreateMovieUseCase";
import { GetMoviesUseCase } from "../../domain/use-cases/GetMoviesUseCase";
import { UpdateMovieUseCase } from "../../domain/use-cases/UpdateMovieUseCase";
import { DeleteMovieUseCase } from "../../domain/use-cases/DeleteMovieUseCase";
import { MovieMapper } from "../../infrastructure/mappers/MovieMapper";

// Esquemas de validación Zod
const createMovieSchema = z.object({
  title: z.string().min(1, "El título es obligatorio"),
  year: z.number().min(1888, "El año debe ser mayor a 1888"),
  director: z.string().min(1, "El director es obligatorio"),
});

const updateMovieSchema = z.object({
  title: z.string().min(1).optional(),
  year: z.number().min(1888).optional(),
  director: z.string().min(1).optional(),
});

const paramsSchema = z.object({
  id: z.string("El ID es obligatorio."),
});

export class MovieController {
  constructor(
    private readonly createUseCase: CreateMovieUseCase,
    private readonly getUseCase: GetMoviesUseCase,
    private readonly updateUseCase: UpdateMovieUseCase,
    private readonly deleteUseCase: DeleteMovieUseCase,
  ) {}

  // POST /movies
  create = async (req: Request, res: Response): Promise<void> => {
    const validation = createMovieSchema.safeParse(req.body);
    if (!validation.success) {
      res
        .status(400)
        .json({ error: "Datos inválidos", details: validation.error.format() });
      return;
    }

    const movie = await this.createUseCase.execute(validation.data);
    res
      .status(201)
      .json({ method: "POST", data: MovieMapper.toPresentation(movie) });
  };

  // GET /movies
  getAll = async (_req: Request, res: Response): Promise<void> => {
    const movies = await this.getUseCase.execute();
    res
      .status(200)
      .json({ method: "GET", data: movies.map(MovieMapper.toPresentation) });
  };

  // PATCH /movies/:id
  update = async (req: Request, res: Response): Promise<void> => {
    const paramsValidation = paramsSchema.safeParse(req.params);
    if (!paramsValidation.success) {
      res.status(400).json({
        error: "ID de ruta inválido",
        details: paramsValidation.error.format(),
      });
      return;
    }

    const validation = updateMovieSchema.safeParse(req.body);
    if (!validation.success) {
      res
        .status(400)
        .json({ error: "Datos inválidos", details: validation.error.format() });
      return;
    }

    const movie = await this.updateUseCase.execute({
      id: paramsValidation.data.id,
      ...validation.data,
    });
    res
      .status(200)
      .json({ method: "UPDATE", data: MovieMapper.toPresentation(movie) });
  };

  // DELETE /movies/:id
  delete = async (req: Request, res: Response): Promise<void> => {
    const paramsValidation = paramsSchema.safeParse(req.params);
    if (!paramsValidation.success) {
      res.status(400).json({
        error: "ID de ruta inválido",
        details: paramsValidation.error.format(),
      });
      return;
    }

    await this.deleteUseCase.execute(paramsValidation.data.id);

    res.status(200).json({
      method: "DELETE",
      message: `Movie ${paramsValidation.data.id} successfully removed`,
    });
  };
}
