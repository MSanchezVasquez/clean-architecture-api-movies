import { Movie } from "../entities/Movie";
import { IMovieRepository } from "../repositories/IMovieRepository";
import { CreateMovieDTO } from "./dtos/MovieDTOs";
//import { ValidationError } from "../errors/DomainError"; // Asumiendo que tienes este error

export class CreateMovieUseCase {
  constructor(private readonly movieRepository: IMovieRepository) {}

  async execute(dto: CreateMovieDTO): Promise<Movie> {
    const newId = crypto.randomUUID();

    const movie = new Movie(newId, dto.title, dto.year, dto.director);

    await this.movieRepository.save(movie);

    return movie;
  }
}
