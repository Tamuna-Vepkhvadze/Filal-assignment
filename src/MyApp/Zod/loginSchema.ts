import { z } from "zod";
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email ან პაროლი არასწორია")
    .email("Email ან პაროლი არასწორია"),
  password: z
    .string()
    .min(1, "Email ან პაროლი არასწორია"),
});