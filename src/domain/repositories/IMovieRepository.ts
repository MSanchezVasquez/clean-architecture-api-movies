import { Movie } from "../entities/Movie";

export interface IMovieRepository {
  /**
   * Recupera una película por su identificador único.
   */
  findById(id: string): Promise<Movie | null>;

  /**
   * Recupera todas las películas (podría extenderse con paginación).
   */
  findAll(): Promise<Movie[]>;

  /**
   * Guarda una nueva película o actualiza una existente.
   */
  save(movie: Movie): Promise<void>;

  /**
   * Elimina una película de la persistencia.
   */
  delete(id: string): Promise<void>;
}
