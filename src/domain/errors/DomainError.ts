export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    // Asegura que el nombre de la clase aparezca correctamente en el stack trace
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}
