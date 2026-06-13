import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app, prisma } from "../../src/app"; // Importamos la app sin el .listen()

describe("E2E - POST /api/movies", () => {
  // Limpiamos la tabla antes de cada test para mantener el aislamiento
  beforeEach(async () => {
    await prisma.movie.deleteMany();
  });

  // Cerramos la conexión al terminar la suite
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("debería crear una película y retornar HTTP 201 (Created) con los datos guardados", async () => {
    // 1. Arrange: Preparamos el DTO exacto que espera tu caso de uso
    const newMoviePayload = {
      title: "Inception",
      year: 2010,
      director: "Christopher Nolan",
    };

    // 2. Act: Disparamos la petición HTTP en memoria
    const response = await request(app)
      .post("/api/movies")
      .send(newMoviePayload);

    // 3. Assert: Validaciones HTTP
    expect(response.status).toBe(201); // O 200, dependiendo de cómo configuraste el res.status() en tu MovieController

    // Validaciones de la estructura de respuesta
    expect(response.body.method).toBe("POST");
    expect(response.body.data).toBeDefined();

    // Verificamos que el UUID autogenerado por el Caso de Uso esté presente
    expect(response.body.data.id).toBeDefined();
    expect(typeof response.body.data.id).toBe("string");

    // Verificamos que los datos devueltos coincidan con el payload enviado
    expect(response.body.data.title).toBe(newMoviePayload.title);
    expect(response.body.data.year).toBe(newMoviePayload.year);
    expect(response.body.data.director).toBe(newMoviePayload.director);

    // 4. Doble Verificación (Opcional pero muy robusto para E2E)
    // Asegurarnos de que realmente impactó la base de datos de pruebas
    const movieInDb = await prisma.movie.findUnique({
      where: { id: response.body.data.id },
    });

    expect(movieInDb).not.toBeNull();
    expect(movieInDb?.title).toBe("Inception");
  });

  it("debería retornar un error HTTP 400 si faltan datos requeridos", async () => {
    // Arrange: Payload incompleto (falta el director y el año)
    const invalidPayload = {
      title: "Incomplete Movie",
    };

    // Act
    const response = await request(app)
      .post("/api/movies")
      .send(invalidPayload);

    // Assert: Debe ser interceptado por tu validador o dominio
    expect(response.status).toBe(400); // Bad Request
  });
});
