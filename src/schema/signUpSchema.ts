import { z } from "zod";

export const registerUserSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must contain at least 2 characters")
    .max(50, "First name is too long"),

  secondName: z
    .string()
    .min(2, "Second name must contain at least 2 characters")
    .max(50, "Second name is too long"),

  phoneNumber: z
    .string()
    .min(10, "Phone number is too short")
    .max(20, "Phone number is too long"),

  mail: z.string().email("Invalid email address"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters")
    .max(64, "Password is too long")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[0-9]/, "Password must contain a number")
    .regex(/[^A-Za-z0-9]/, "Password must contain a special character"),
});
export type RegisterUserInput = z.infer<typeof registerUserSchema>;
