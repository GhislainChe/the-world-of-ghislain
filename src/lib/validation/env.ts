import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});
const publicSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().default("The World of Ghislain"),
});
export const serverEnv = serverSchema.parse({ NODE_ENV: process.env.NODE_ENV });
export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
});
export function validateServerEnv(input: unknown) {
  return serverSchema.safeParse(input);
}
