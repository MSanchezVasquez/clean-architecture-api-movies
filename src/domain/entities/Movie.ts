export class Movie {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly year: number,
    public readonly director: string,
  ) {
    this.validate();
  }

  /**
   * Reglas de negocio empresariales.
   * La entidad se valida a sí misma en el momento de su creación.
   */
  private validate(): void {
    if (!this.title || this.title.trim().length === 0) {
      throw new Error(
        "Violación de dominio: El título de la película es obligatorio.",
      );
    }

    if (this.year < 1888) {
      // 1888 es históricamente el año de la primera película (Roundhay Garden Scene)
      throw new Error(
        "Violación de dominio: El año de estreno no puede ser anterior a 1888.",
      );
    }

    if (!this.director || this.director.trim().length === 0) {
      throw new Error("Violación de dominio: El director es obligatorio.");
    }
  }

  /**
   * Ejemplo de comportamiento de dominio:
   * Si las películas pudieran cambiar de título, la regla debe aplicarse aquí.
   */
  // public updateTitle(newTitle: string): void {
  //   // lógica y validación...
  // }
}
