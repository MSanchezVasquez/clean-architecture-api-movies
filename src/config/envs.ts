import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  // Validación estricta para la conexión de Prisma
  DATABASE_URL: z
    .string()
    .url("La URL de la base de datos es obligatoria para arrancar"),
});

const _envs = envSchema.safeParse(process.env);

if (!_envs.success) {
  console.error(
    "❌ Error Crítico: Variables de entorno inválidas o faltantes.",
  );
  console.error(_envs.error.format());
  process.exit(1);
}

export const envs = Object.freeze(_envs.data);
