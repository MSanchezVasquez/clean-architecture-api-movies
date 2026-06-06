export interface CreateMovieDTO {
  title: string;
  year: number;
  director: string;
}

export interface UpdateMovieDTO {
  id: string;
  title?: string | undefined;
  year?: number | undefined;
  director?: string | undefined;
}
