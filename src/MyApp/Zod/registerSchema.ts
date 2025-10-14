import { z } from "zod";
export const registerSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "სახელი უნდა შეიცავდეს მინიმუმ 2 ასოს")
      .regex(/^[ა-ჰa-zA-Z]+$/, "სახელი უნდა შეიცავდეს მხოლოდ ასოებს"),
    lastName: z
      .string()
      .min(2, "გვარი უნდა შეიცავდეს მინიმუმ 2 ასოს")
      .regex(/^[ა-ჰa-zA-Z]+$/, "გვარი უნდა შეიცავდეს მხოლოდ ასოებს"),
    email: z
      .string()
      .email("გთხოვთ მიუთითოთ სწორი ელ.ფოსტა"),
    password: z
      .string()
      .min(6, "პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო")
      .regex(/[A-Z]/, "პაროლი უნდა შეიცავდეს ერთ დიდ ასოს")
      .regex(/[0-9]/, "პაროლი უნდა შეიცავდეს ერთ ციფრს"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "პაროლები არ ემთხვევა",
    path: ["confirmPassword"],
  });
export type RegisterData = z.infer<typeof registerSchema>;









