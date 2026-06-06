import { PrismaClient } from "@prisma/client";
import { IMovieRepository } from "../../domain/repositories/IMovieRepository";
import { Movie } from "../../domain/entities/Movie";
import { MovieMapper } from "../mappers/MovieMapper";

export class PrismaMovieRepository implements IMovieRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<Movie | null> {
    const raw = await this.prisma.movie.findUnique({ where: { id } });
    if (!raw) return null;
    return MovieMapper.toDomain(raw);
  }

  async findAll(): Promise<Movie[]> {
    const rawMovies = await this.prisma.movie.findMany();
    return rawMovies.map(MovieMapper.toDomain);
  }

  async save(movie: Movie): Promise<void> {
    const rawData = MovieMapper.toPersistence(movie);

    // Upsert nos sirve tanto para crear como para actualizar limpiamente
    await this.prisma.movie.upsert({
      where: { id: movie.id },
      update: rawData,
      create: rawData,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.movie.delete({ where: { id } });
  }
}
