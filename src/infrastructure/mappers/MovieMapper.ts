import { Movie as PrismaMovie, Prisma } from "@prisma/client";
import { Movie } from "../../domain/entities/Movie";

export class MovieMapper {
  /**
   * ⬇️ Infraestructura a Dominio
   */
  public static toDomain(raw: PrismaMovie): Movie {
    return new Movie(raw.id, raw.title, raw.year, raw.director);
  }

  /**
   * ⬆️ Dominio a Infraestructura
   */
  public static toPersistence(movie: Movie) {
    return {
      id: movie.id,
      title: movie.title,
      year: movie.year,
      director: movie.director,
    };
  }

  /**
   * 🌐 Dominio a Presentación (Web)
   */
  public static toPresentation(movie: Movie) {
    return {
      id: movie.id,
      title: movie.title,
      year: movie.year,
      director: movie.director,
    };
  }
}
