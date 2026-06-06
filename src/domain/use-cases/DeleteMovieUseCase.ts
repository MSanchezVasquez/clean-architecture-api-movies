import { IMovieRepository } from "../repositories/IMovieRepository";
import { NotFoundError } from "../errors/NotFoundError";

export class DeleteMovieUseCase {
  constructor(private readonly movieRepository: IMovieRepository) {}

  async execute(id: string): Promise<void> {
    const movie = await this.movieRepository.findById(id);

    if (!movie) {
      throw new NotFoundError(
        `No se puede eliminar: Película con ID ${id} no encontrada.`,
      );
    }

    await this.movieRepository.delete(id);
  }
}
