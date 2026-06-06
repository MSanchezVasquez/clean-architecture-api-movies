import { Movie } from "../entities/Movie";
import { IMovieRepository } from "../repositories/IMovieRepository";

export class GetMoviesUseCase {
  constructor(private readonly movieRepository: IMovieRepository) {}

  async execute(): Promise<Movie[]> {
    return await this.movieRepository.findAll();
  }
}
