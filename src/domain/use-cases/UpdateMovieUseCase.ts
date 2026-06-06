import { Movie } from "../entities/Movie";
import { IMovieRepository } from "../repositories/IMovieRepository";
import { UpdateMovieDTO } from "./dtos/MovieDTOs";
import { NotFoundError } from "../errors/NotFoundError";

export class UpdateMovieUseCase {
  constructor(private readonly movieRepository: IMovieRepository) {}

  async execute(dto: UpdateMovieDTO): Promise<Movie> {
    const existingMovie = await this.movieRepository.findById(dto.id);

    if (!existingMovie) {
      throw new NotFoundError(`Película con ID ${dto.id} no encontrada.`);
    }

    const updateMovie = new Movie(
      existingMovie.id,
      dto.title ?? existingMovie.title,
      dto.year ?? existingMovie.year,
      dto.director ?? existingMovie.director,
    );

    await this.movieRepository.save(updateMovie);

    return updateMovie;
  }
}
